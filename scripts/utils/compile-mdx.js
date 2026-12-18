// Compiles MDX like the build (gatsby-plugin-mdx 5 with the site's
// mdxOptions): the body without its YAML frontmatter. Throws the compiler's
// VFileMessage (reason, line, column) with lines counted in the whole file.
const { compileSync } = require('@mdx-js/mdx');
const grayMatter = require('@gr2m/gray-matter');
const visit = require('unist-util-visit');
const { remarkPlugins, rehypePlugins } = require('../../gatsby/mdx-options');

// the build fails on these too (gatsby/mdx-fields.js)
const remarkNoImports = () => (tree, file) => {
  visit(tree, 'mdxjsEsm', (node) => {
    if (node.data.estree.body.some((n) => n.type === 'ImportDeclaration')) {
      file.fail(
        '`import` isn\'t supported in docs content: it is rendered without a bundler. Use `src="/images/..."` for images.',
        node.position.start
      );
    }
  });
};

// the body gatsby-plugin-mdx 5 compiles, and how many lines precede it
const splitFrontmatter = (mdxText) => {
  const { content } = grayMatter(mdxText, {
    language: 'yaml',
    engines: { js: () => ({}), javascript: () => ({}), json: () => ({}) },
  });

  return {
    content,
    offset: mdxText.split('\n').length - content.split('\n').length,
  };
};

const compileMDX = (mdxText, { checks = [] } = {}) => {
  const { content, offset } = splitFrontmatter(mdxText);

  try {
    return compileSync(content, {
      remarkPlugins: [...remarkPlugins, remarkNoImports, ...checks],
      rehypePlugins,
      providerImportSource: '@mdx-js/react',
    });
  } catch (error) {
    // unclosed-tag errors have no position, only `(line:col-…)` in the text
    const opening = error.line == null && /\((\d+):(\d+)-/.exec(error.reason);
    if (opening) {
      [error.line, error.column] = [Number(opening[1]), Number(opening[2])];
    }
    if (error.line) {
      error.line += offset;
    }
    throw error;
  }
};

module.exports = { compileMDX, splitFrontmatter };
