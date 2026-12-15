// MDX 2 doesn't pass lowercase JSX written in content (`<table>`, `<a href>`)
// through the components mapping; MDX 1 did. Un-mark the elements the theme
// and MDXContainer map so they keep their styling and behaviour.
const MAPPED = new Set(['a', 'img', 'video', 'table']);

const isJsx = (node) =>
  node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement';

// the theme's `pre` reads `children.props`, so only `<pre><code>…</code></pre>`
const isCodeBlock = (node) =>
  node.name === 'pre' &&
  node.children.length === 1 &&
  isJsx(node.children[0]) &&
  node.children[0].name === 'code';

const walk = (node) => {
  if (
    isJsx(node) &&
    node.data &&
    (MAPPED.has(node.name) || isCodeBlock(node))
  ) {
    delete node.data._mdxExplicitJsx;
  }

  (node.children || []).forEach(walk);
};

module.exports = () => walk;
