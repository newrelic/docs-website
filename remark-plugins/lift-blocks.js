// Block elements written inside a line of text (`` `id` <h5>number</h5> ``,
// a <Callout> continuing a text line) end up inside a <p>, which the browser
// splits apart while parsing; React 18 then reports a hydration mismatch and
// re-renders the page. Split the paragraph the way the browser does instead.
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
  'li',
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

const isBlock = (node) =>
  node.type === 'mdxJsxTextElement' && BLOCKS.has(node.name);
// a line break left between lifted blocks (`<li>…</li>  ` + newline)
const isBlank = (node) =>
  node.type === 'break' || (node.type === 'text' && !node.value.trim());

const split = (paragraph) => {
  const result = [];
  let run = [];
  const flush = () => {
    if (run.some((node) => !isBlank(node))) {
      result.push({ ...paragraph, children: run });
    }
    run = [];
  };

  paragraph.children.forEach((node) => {
    if (isBlock(node)) {
      flush();
      result.push({ ...node, type: 'mdxJsxFlowElement' });
    } else {
      run.push(node);
    }
  });
  flush();

  return result;
};

const walk = (node) => {
  if (!node.children) {
    return;
  }

  node.children = node.children.flatMap((child) =>
    child.type === 'paragraph' && child.children.some(isBlock)
      ? split(child)
      : [child]
  );
  node.children.forEach(walk);
};

module.exports = () => walk;
