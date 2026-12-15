// Mdx fields gatsby-plugin-mdx 5 dropped or changed.
//
// `compiledBody`: the MDX compiled at build time by gatsby-plugin-mdx's own
// pipeline (mdxOptions + gatsbyRemarkPlugins) into a function body, which
// MDXContainer runs. MDX code stays in page-data as with MDX 1, so templates
// can render any queried Mdx node (release notes on their landing page,
// install guide steps), which gatsby-plugin-mdx 5 only supports for a page's
// own file. The same compile fills `tableOfContents`.
//
// `mdxAST`: the MDX 1 (next.8) parse tree the RSS and llms.txt plugins read.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { toc } = require('mdast-util-toc');
const visit = require('unist-util-visit');
const { compileMDXWithCustomOptions } = require('gatsby-plugin-mdx');
const unified = require('unified');
const remarkParse = require('remark-parse');
const remarkMdx = require('remark-mdx');
const remarkMdxjs = require('remark-mdxjs');
// the plugin's own tableOfContents formatter (dist has no exports map)
const remarkInferTocMeta = require('gatsby-plugin-mdx/dist/remark-infer-toc-meta')
  .default;

// headings inside <Step> show in the page's table of contents
const isStep = (node) =>
  node.type === 'mdxJsxFlowElement' && node.name === 'Step';
const tocWithSteps = (tree, options) => {
  // gatsby-plugin-mdx 3 gave a bare `## ` no entry (a heading holding only
  // JSX still gets an empty one, as it did there)
  const headed = {
    ...tree,
    children: tree.children.filter(
      (node) => node.type !== 'heading' || node.children.length
    ),
  };
  const result = toc(headed, { ...options, parents: [isStep, 'root'] });
  // `{'<'}` in a heading: keep the string as text (the formatter only reads text)
  visit(result.map || { children: [] }, 'mdxTextExpression', (node) => {
    const string = /^\s*(['"])(.*)\1\s*$/.exec(node.value);
    if (string) {
      Object.assign(node, { type: 'text', value: string[2] });
    }
  });
  return result;
};

// The plugin compiles with the classic JSX runtime, whose `import React`
// becomes `await import("react")` in a function body. Read it from the
// function's argument instead so the body runs synchronously.
const recmaReactFromArguments = () => (tree, file) => {
  tree.body.forEach((node) => {
    const declaration =
      node.type === 'VariableDeclaration' && node.declarations[0];
    const init = declaration && declaration.init;

    if (!init || init.type !== 'AwaitExpression') {
      return;
    }

    const source = init.argument.source.value;

    if (source !== 'react') {
      file.fail(
        `\`import ... from '${source}'\` isn't supported in docs content: ` +
          'it is rendered without a bundler. Use `src="/images/..."` for images.',
        node
      );
    }

    declaration.init = {
      type: 'MemberExpression',
      object: { type: 'Identifier', name: 'arguments' },
      property: { type: 'Literal', value: 0 },
      computed: true,
      optional: false,
    };
  });
};

const customOptions = {
  mdxOptions: {
    outputFormat: 'function-body',
    remarkPlugins: [
      [remarkInferTocMeta, { toc: tocWithSteps, visit, maxDepth: 6 }],
    ],
    recmaPlugins: [recmaReactFromArguments],
  },
};

// Gatsby keeps its cache across builds (Netlify too) and only clears it when
// gatsby-config/gatsby-node or a plugin changes, not these files.
const PIPELINE_FILES = [
  __filename,
  path.join(__dirname, 'mdx-options.js'),
  ...[
    'remark-plugins',
    'rehype-plugins/gatsby-inline-images',
    'rehype-plugins/utils',
  ].flatMap((dir) =>
    fs
      .readdirSync(path.join(__dirname, '..', dir))
      .map((file) => path.join(__dirname, '..', dir, file))
      .filter((file) => fs.statSync(file).isFile())
  ),
];
const pipelineDigest = crypto
  .createHash('md5')
  .update(PIPELINE_FILES.map((file) => fs.readFileSync(file)).join(''))
  .digest('hex');

// ponytail: keeps MDX 1's parser for build-time feeds only; port the RSS and
// llms-txt plugins to MDX 2 trees to drop it.
const mdx1Parser = unified().use(remarkParse).use(remarkMdx).use(remarkMdxjs);

module.exports = (helpers) => {
  const { getNode, pathPrefix, reporter, cache, getCache, store } = helpers;
  const { pluginOptions } = store
    .getState()
    .flattenedPlugins.find(({ name }) => name === 'gatsby-plugin-mdx');
  const pending = new Map();

  const compile = async (mdxNode) => {
    const key = `compiled-mdx-${pipelineDigest}-${mdxNode.internal.contentDigest}-${pathPrefix}`;
    const cached = await cache.get(key);

    if (cached) {
      return cached;
    }

    const result = await compileMDXWithCustomOptions(
      {
        source: mdxNode.body,
        absolutePath: getNode(mdxNode.parent).absolutePath,
      },
      {
        ...helpers,
        pluginOptions,
        customOptions,
        // holds the file -> Mdx node ids gatsbyRemarkPlugins look up
        cache: getCache('gatsby-plugin-mdx'),
        // gatsby-plugin-mdx registers its error text for its own reporter
        // only; without this the site's build fails with "UNKNOWN"
        reporter: Object.assign(Object.create(reporter), {
          panicOnBuild: ({ context: { absolutePath, errorMeta } }) =>
            reporter.panicOnBuild(
              `Failed to compile ${absolutePath}: ${errorMeta.message}`,
              errorMeta
            ),
        }),
      }
    );

    if (!result) {
      return null;
    }

    const compiled = { body: result.processedMDX, toc: result.metadata.toc };
    await cache.set(key, compiled);

    return compiled;
  };

  // compiledBody and tableOfContents of one node resolve together
  const compileOnce = (mdxNode) => {
    if (!pending.has(mdxNode.id)) {
      pending.set(
        mdxNode.id,
        compile(mdxNode).finally(() => pending.delete(mdxNode.id))
      );
    }

    return pending.get(mdxNode.id);
  };

  return {
    compiledBody: {
      type: 'String',
      resolve: async (mdxNode) => (await compileOnce(mdxNode))?.body,
    },
    tableOfContents: {
      type: 'JSON',
      resolve: async (mdxNode) => (await compileOnce(mdxNode))?.toc,
    },
    mdxAST: {
      type: 'JSON',
      resolve: (mdxNode) => {
        try {
          return mdx1Parser.parse(mdxNode.body);
        } catch (error) {
          reporter.warn(
            `mdxAST: ${mdxNode.internal.contentFilePath}: ${error.message}`
          );
          return null;
        }
      },
    },
  };
};
