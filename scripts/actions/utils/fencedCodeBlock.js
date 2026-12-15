// Re-splits code blocks that MDX 1's parser (next.8) closed too late
// (mdx-js/mdx#1283). Only scripts/updateImgSrc.js still parses with next.8.
const unified = require('unified');
const remarkParse = require('remark-parse');
const remarkMdx = require('remark-mdx');
const remarkMdxjs = require('remark-mdxjs');
const visit = require('unist-util-visit');

const INVALID_CODE_BLOCK = /`{3,}\n/;

// the parser half of next.8's createCompiler()
const compiler = unified().use(remarkParse).use(remarkMdx).use(remarkMdxjs);

const fencedCodeBlock = () => (tree) => {
  visit(
    tree,
    (node) => node.type === 'code' && INVALID_CODE_BLOCK.test(node.value),
    (node, idx, parent) => {
      const idxOfCode = node.value.indexOf('```');
      const text = node.value.slice(0, idxOfCode);
      const parsed = compiler.parse(
        node.value.slice(idxOfCode).replace(/^`+/, '')
      );

      node.value = text.trim();
      parent.children.splice(idx + 1, 0, ...parsed.children);
    }
  );
};

module.exports = fencedCodeBlock;
