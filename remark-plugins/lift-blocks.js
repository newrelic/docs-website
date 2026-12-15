// Block elements written inside a line of text (`` `id` <h5>number</h5> ``,
// a <Callout> continuing a text line) end up inside a <p>, which the browser
// splits apart while parsing; React 18 then reports a hydration mismatch and
// re-renders the page. Gatsby 4 (React 17) patched the DOM back to a <p>
// holding the blocks, so render that paragraph as a <div data-mdx1-p>, which
// MDXContainer styles like a <p>.
// <li>s on a text line inside a list go into the list itself; MDX 1 wrapped
// them in a <p>, so the list gets data-mdx1-inline-items (see MDXContainer).
const BLOCKS = new Set([
  'blockquote',
  'div',
  'figure',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ol',
  'p',
  'pre',
  'table',
  'ul',
  // site components that render a block
  'Callout',
  'FunctionDefinition',
  'InlineSignup',
  'InstallFeedback',
  'OptionReference',
]);
const LISTS = new Set(['ul', 'ol']);

const isJsx = (node) => node.type === 'mdxJsxTextElement';
// Elements MDX 2 read as their own block but MDX 1 as part of a text line
// (see unwrap-jsx-lines) count as blocks too, unless they're inline.
const INLINE = new Set([
  'a',
  'br',
  'code',
  'em',
  'img',
  'span',
  'strong',
  'DNT',
  'Icon',
  'InlineCode',
  'InlinePopover',
  'Link',
]);
const isBlock = (node) =>
  isJsx(node) &&
  (BLOCKS.has(node.name) ||
    Boolean(node.data && node.data.mdx1Inline && !INLINE.has(node.name)));
const isItem = (node) => isJsx(node) && node.name === 'li';
// a line break left between items (`<li>…</li>  ` + newline)
const isBlank = (node) =>
  node.type === 'break' || (node.type === 'text' && !node.value.trim());

const flag = (name) => ({ type: 'mdxJsxAttribute', name, value: '' });

const asDiv = (paragraph) => ({
  type: 'mdxJsxFlowElement',
  name: 'div',
  attributes: [flag('data-mdx1-p')],
  children: paragraph.children,
  position: paragraph.position,
});

const walk = (node) => {
  if (!node.children) {
    return;
  }

  node.children = node.children.flatMap((child) => {
    if (child.type !== 'paragraph') {
      return [child];
    }

    const content = child.children.filter((item) => !isBlank(item));
    if (LISTS.has(node.name) && content.length && content.every(isItem)) {
      node.attributes.push(flag('data-mdx1-inline-items'));
      return content.map((item) => ({ ...item, type: 'mdxJsxFlowElement' }));
    }

    return child.children.some(isBlock) ? [asDiv(child)] : [child];
  });
  node.children.forEach(walk);
};

module.exports = () => walk;
