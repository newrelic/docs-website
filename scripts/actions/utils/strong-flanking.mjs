// CommonMark's rule for whether a `**` run can open or close bold, given the
// characters on either side of it (undefined = start/end of the line). MDX 1
// (remark-parse 8) was laxer: it bolded `**Alerts **` and, common in Japanese,
// `**有効：**これは`. MDX 2 shows those asterisks as text.
const PUNCTUATION = /[\p{P}!-/:-@[-`{-~]/u;

const isWhitespace = (char) => !char || /\s/u.test(char);
const isPunctuation = (char) => Boolean(char) && PUNCTUATION.test(char);

export const canOpen = (before, after) =>
  !isWhitespace(after) &&
  (!isPunctuation(after) || isWhitespace(before) || isPunctuation(before));

export const canClose = (before, after) =>
  !isWhitespace(before) &&
  (!isPunctuation(before) || isWhitespace(after) || isPunctuation(after));
