// MDX 1 (legacy remark-parse) and MDX 2 (CommonMark) decide differently when a
// list is loose (its items' text wrapped in <p>, with paragraph spacing).
// MDX 1, from remark-parse 8's list tokenizer:
// - a list is loose when an empty line separates two items (a line of spaces
//   was item content, not a separator); two empty lines end the list;
// - an item is loose when its source, nested content included, has an empty
//   line followed by more content, after removing the item's common indent
//   (which also empties lines holding only that much indent).
// Do the same so lists keep Gatsby 4's spacing.
const EMPTY = /^\r?$/;

const width = (space) =>
  [...space].reduce(
    (size, char) => (char === '\t' ? size + 4 - (size % 4) : size + 1),
    0
  );

const itemLoose = (lines, bullet) => {
  const indents = lines
    .slice(1)
    .filter((line) => line.trim())
    .map((line) => width(line.match(/^[ \t]*/)[0]));
  // a line with no indent: remark-parse 8 removes none
  const common = indents.includes(0) ? 0 : Math.min(bullet, ...indents);
  const empty = (line) =>
    line === '' || (/^[ \t]+$/.test(line) && width(line) <= common);
  const last = lines.map((line) => Boolean(line.trim())).lastIndexOf(true);

  return lines.some((line, i) => i > 0 && i < last && empty(line));
};

module.exports = () => (tree, file) => {
  const src = String(file.value);
  if (!src) {
    return;
  }
  // empty lines between two items (the in-between lines, not the partial
  // lines the items end and start on)
  const emptyLines = (a, b) =>
    src
      .slice(a.position.end.offset, b.position.start.offset)
      .split('\n')
      .slice(1, -1)
      .filter((line) => EMPTY.test(line)).length;

  const split = (list) => {
    const lists = [];
    list.children.forEach((item, i) => {
      if (i === 0 || emptyLines(list.children[i - 1], item) > 1) {
        lists.push({
          ...list,
          start: list.ordered
            ? Number(src.slice(item.position.start.offset).match(/\d*/)[0]) ||
              list.start
            : list.start,
          children: [],
        });
      }
      lists[lists.length - 1].children.push(item);
    });
    lists.forEach((part) => {
      part.position = {
        start: part.children[0].position.start,
        end: part.children[part.children.length - 1].position.end,
      };
      part.children.forEach((item) => {
        const start = item.position.start.offset;
        // the item's column plus its marker and the spaces after it
        const [marker] = src.slice(start).match(/^\S*[ \t]*/);
        item.spread = itemLoose(
          src.slice(start, item.position.end.offset).split('\n'),
          item.position.start.column - 1 + width(marker)
        );
      });
      part.spread = part.children.some(
        (item, i) => i > 0 && emptyLines(part.children[i - 1], item) > 0
      );
    });
    return lists;
  };

  const walk = (node) => {
    if (!node.children) {
      return;
    }
    node.children = node.children.flatMap((child) =>
      child.type === 'list' && child.position ? split(child) : [child]
    );
    node.children.forEach(walk);
  };

  walk(tree);
};
