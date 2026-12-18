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

// these can only hold inline content
const INLINE_ONLY = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

const isBlank = (node) => node.type === 'text' && !node.value.trim();

// `<p>\n**text**\n</p>`: MDX 2 gives the <p> a paragraph of its own
const unwrapOwnParagraph = (element) => {
  const [only] = element.children;
  if (element.children.length === 1 && only.type === 'paragraph') {
    element.children = only.children;
  }
};

const restore = (element) => {
  if (INLINE_ONLY.has(element.name)) {
    return;
  }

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
  } else if (['ul', 'ol'].includes(element.name)) {
    // MDX 1 put these <li>s in a <p>; see MDXContainer
    element.attributes.push({
      type: 'mdxJsxAttribute',
      name: 'data-mdx1-inline-items',
      value: '',
    });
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
// that paragraph (`Icon to display.` + newline + `<OptionReference>`), so
// it shared the paragraph's <p> and nothing inside it got one. Put it back in
// the paragraph; lift-blocks renders a paragraph holding blocks as a <div>.
const continuesParagraph = (node, previous) =>
  node.type === 'mdxJsxFlowElement' &&
  previous &&
  previous.type === 'paragraph' &&
  node.position &&
  previous.position &&
  node.position.start.line === previous.position.end.line + 1;

const joinParagraph = (paragraph, element) => {
  const content = element.children.filter((node) => !isBlank(node));
  if (content.length === 1 && content[0].type === 'paragraph') {
    element.children = content[0].children;
  }
  paragraph.children.push(
    { type: 'text', value: '\n' },
    // inline for MDX 1, so nothing in it gets restored
    { ...element, type: 'mdxJsxTextElement', data: { mdx1Inline: true } }
  );
  paragraph.position = {
    start: paragraph.position.start,
    end: element.position.end,
  };
};

const walk = (node) => {
  if (!node.children) {
    return;
  }

  node.children = node.children.reduce((siblings, child) => {
    const previous = siblings[siblings.length - 1];
    if (continuesParagraph(child, previous)) {
      joinParagraph(previous, child);
    } else {
      siblings.push(child);
    }
    return siblings;
  }, []);

  node.children.forEach((child) => {
    if (child.data && child.data.mdx1Inline) {
      return;
    }

    if (child.type === 'mdxJsxFlowElement' && INLINE_ONLY.has(child.name)) {
      unwrapOwnParagraph(child);
    }

    if (child.type === 'mdxJsxFlowElement') {
      restore(child);
    }

    walk(child);
  });
};

module.exports = () => walk;
