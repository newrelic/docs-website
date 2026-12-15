// MDX 1 (next.8) parsed a line holding one JSX element, like `<td>x</td>`, as a
// block whose content is markdown, so its text got a <p> and a lone child
// element became a block too. MDX 2 turns that line into a flow element with
// inline children (no <p>). This restores the MDX 1 tree so tables, lists,
// tabs and DNT lines render as before.
const PHRASING = new Set([
  'text',
  'emphasis',
  'strong',
  'delete',
  'inlineCode',
  'inlineMath',
  'break',
  'link',
  'linkReference',
  'image',
  'imageReference',
  'footnoteReference',
  'mdxJsxTextElement',
  'mdxTextExpression',
]);
// MDX 1 put a <p> directly in these too (`<tr><td>a</td><td>b</td></tr>`),
// which is invalid DOM and breaks React 18 hydration, so keep MDX 2's tree.
const NO_P = new Set([
  'table',
  'thead',
  'tbody',
  'tfoot',
  'tr',
  'p',
  'ul',
  'ol',
]);

const isBlank = (node) => node.type === 'text' && !node.value.trim();

const restore = (element) => {
  const content = element.children.filter((node) => !isBlank(node));

  if (!content.length || !content.every((node) => PHRASING.has(node.type))) {
    return;
  }

  const [only] = content;

  if (content.length === 1 && only.type === 'mdxJsxTextElement') {
    only.type = 'mdxJsxFlowElement';
    element.children = [only];
    restore(only);
  } else if (content.length === 1 && only.type === 'mdxTextExpression') {
    only.type = 'mdxFlowExpression';
    element.children = [only];
  } else if (!NO_P.has(element.name)) {
    const first = element.children[0];
    const last = element.children[element.children.length - 1];
    element.children = [
      {
        type: 'paragraph',
        children: element.children,
        position: first.position &&
          last.position && {
            start: first.position.start,
            end: last.position.end,
          },
      },
    ];
  }
};

// MDX 1 read a JSX line right after a text line (no blank line) as part of
// that paragraph, so nothing inside it got a <p>.
const continuesParagraph = (node, previous) =>
  node.type === 'mdxJsxFlowElement' &&
  previous &&
  previous.type === 'paragraph' &&
  node.position &&
  previous.position &&
  node.position.start.line === previous.position.end.line + 1;

const walk = (node) => {
  (node.children || []).forEach((child, index, siblings) => {
    if (continuesParagraph(child, siblings[index - 1])) {
      return;
    }

    if (child.type === 'mdxJsxFlowElement') {
      restore(child);
    }

    walk(child);
  });
};

module.exports = () => walk;
