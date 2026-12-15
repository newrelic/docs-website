#!/usr/bin/env node
/* eslint-disable no-console */
// Content fixes for MDX 2 (Gatsby 5). Each fix leaves already-fixed content
// unchanged, so this can be re-run after translation PRs merge.
//
//   node scripts/gatsby5-codemods/index.mjs [file or dir ...]   (default: all MDX content)
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { createProcessor } from '@mdx-js/mdx';
import { canOpen, canClose } from '../actions/utils/strong-flanking.mjs';

const require = createRequire(import.meta.url);
const { remarkPlugins } = require('../../gatsby/mdx-options');
const processor = createProcessor({ remarkPlugins });

// MDX 2 tree with positions in the file (frontmatter blanked), or null
const parse = (src, parser = processor) => {
  try {
    return parser.parse(
      src.replace(/^---\n[\s\S]*?\n---\n/, (frontmatter) =>
        frontmatter.replace(/[^\n]/g, ' ')
      )
    );
  } catch {
    return null;
  }
};

const isComment = (node) =>
  node.type === 'mdxFlowExpression' &&
  /^\s*\/\*[\s\S]*\*\/\s*$/.test(node.value);

// Lines holding literal `**` as MDX 2 parses them, or null if it can't parse.
const literalBoldLines = (src) => {
  const tree = parse(src);
  const lines = new Set();
  const mark = ({ position: { start, end } }) => {
    for (let l = start.line; l <= end.line; l++) {
      lines.add(l);
    }
  };
  // literal asterisks, or bold paired across another run (bold in bold)
  const walk = (node, inStrong) => {
    if (node.type === 'text' && node.value.includes('**')) {
      mark(node);
    }
    if (node.type === 'strong' && inStrong) {
      mark(node);
    }
    (node.children || []).forEach((child) =>
      walk(child, inStrong || node.type === 'strong')
    );
  };

  if (!tree) {
    return null;
  }

  walk(tree);
  return lines;
};

// Splits MDX source into code fences and everything else, so text fixes never
// touch code samples.
const FENCE = /^([ \t]*)(`{3,}|~{3,})/;
const mapOutsideFences = (src, fn) => {
  const out = [];
  let text = [];
  let fence = null;
  const flush = () => {
    if (text.length) {
      out.push(fn(text.join('\n')));
    }
    text = [];
  };

  for (const line of src.split('\n')) {
    const match = line.match(FENCE);
    const trimmed = line.trim();

    if (!fence && !match) {
      text.push(line);
      continue;
    }

    flush();
    out.push(line);

    if (!fence) {
      fence = match[2];
    } else if (
      trimmed[0] === fence[0] &&
      /^(`+|~+)$/.test(trimmed) &&
      trimmed.length >= fence.length
    ) {
      fence = null;
    }
  }

  flush();
  return out.join('\n');
};

// `import x from 'images/a.webp'` + `src={x}` -> `src="/images/a.webp"`.
// Content is rendered without a bundler; static/images is served at /images.
export const imageImports = (src) => {
  const imports = {};
  const out = mapOutsideFences(src, (text) =>
    text.replace(
      /^import\s+(\w+)\s+from\s+['"]images\/([^'"]+)['"];?[ \t]*\n/gm,
      (_, name, file) => {
        imports[name] = `/images/${file}`;
        return '';
      }
    )
  );

  return mapOutsideFences(out, (text) =>
    Object.entries(imports).reduce(
      (result, [name, url]) => result.replaceAll(`{${name}}`, `"${url}"`),
      text
    )
  );
};

// The translation pipeline drops the braces of `{/* … */}` inside <DNT>, so
// the comment showed as text.
export const dntComments = (src) =>
  mapOutsideFences(src, (text) =>
    text.replace(/<DNT>\s*(\/\*[\s\S]*?\*\/)\s*<\/DNT>/g, '{$1}')
  );

// `<InlineCode>` content split over lines by the translation pipeline. MDX 2
// can't close an inline tag at the start of a line (`\n</InlineCode>`), so put
// it back on one line
// (and on the text line it continues, as in the English source).
export const inlineCodeLines = (src) =>
  mapOutsideFences(src, (text) =>
    text.replace(
      /(\n[ \t]*)?<InlineCode>([^<]*\n[ \t]*)<\/InlineCode>/g,
      (match, lineStart, body, offset) => {
        const code = `<InlineCode>${body
          .trim()
          .replace(/\s*\n\s*/g, ' ')}</InlineCode>`;

        if (!lineStart) {
          return code;
        }

        const previousLine = text.slice(0, offset).split('\n').pop().trim();
        const continuesText =
          previousLine &&
          !previousLine.startsWith('<') &&
          !previousLine.endsWith('>');

        return continuesText ? ` ${code}` : `${lineStart}${code}`;
      }
    )
  );

// `**bold**` that MDX 1 bolded but MDX 2 doesn't (see strong-flanking.mjs).
// The space moves out of `**Alerts **`; otherwise the run becomes <strong>,
// which renders the same.
const isWs = (char) => !char || /\s/u.test(char);

// `**` runs on a line, outside inline code and not escaped or part of `***`
// `**` runs on a line, outside inline code and not escaped. A `***` closing a
// bold (`**Data + Core ***`) counts as `*` + `**`, which MDX 1 read it as.
const strongRuns = (line) => {
  const runs = [];
  const re = /(`+)[\s\S]*?\1|\\.|\*+/g;
  let match;

  while ((match = re.exec(line))) {
    if (match[0] === '**') {
      runs.push({ at: match.index });
    } else if (match[0] === '***' && runs.length % 2) {
      runs.push({ at: match.index + 1, merged: true });
    }
  }

  return runs;
};

const boldFlankingLines = (src) =>
  mapOutsideFences(src, (text) =>
    text
      .split('\n')
      // `**a****b**`: two bold runs MDX 1 read separately; one run reads the same
      .map((line) => line.replace(/(?<=[^\s*>])\*{4}(?=[^\s*<])/g, ''))
      .map((line) => {
        const runs = strongRuns(line);
        // an odd count means bold spanning lines; leave those alone
        if (runs.length % 2) {
          return line;
        }

        let out = '';
        let last = 0;

        for (let i = 0; i + 1 < runs.length; i += 2) {
          const open = runs[i].at;
          const close = runs[i + 1].at;
          const body = line.slice(open + 2, close);
          const before = line[open - 1];
          const after = line[close + 2];
          const core = body.trim();

          if (
            !core ||
            (!runs[i + 1].merged &&
              canOpen(before, body[0]) &&
              canClose(body[body.length - 1], after))
          ) {
            continue;
          }

          // MDX 1 bolded `** x **` too; move the spaces out
          const lead = body.slice(0, body.indexOf(core));
          const trail = body.slice(lead.length + core.length);
          const replacement =
            !runs[i + 1].merged &&
            canOpen(lead ? ' ' : before, core[0]) &&
            canClose(core[core.length - 1], trail ? ' ' : after)
              ? `${isWs(before) ? '' : lead}**${core}**${
                  isWs(after) ? '' : trail
                }`
              : `<strong>${body}</strong>`;

          out += line.slice(last, open) + replacement;
          last = close + 2;
        }

        return out + line.slice(last);
      })
      .join('\n')
  );

// Keeps a line's change only where MDX 2 showed literal `**` there and the
// change removes them, or where the change makes the file compile.
export const boldFlanking = (src) => {
  const fixed = boldFlankingLines(src);

  if (fixed === src) {
    return src;
  }

  const before = literalBoldLines(src);

  if (!before) {
    return literalBoldLines(fixed) ? fixed : src;
  }

  const lines = src.split('\n');
  const fixedLines = fixed.split('\n');
  const pick = (keep) =>
    lines.map((line, i) => (keep(i + 1) ? fixedLines[i] : line)).join('\n');
  const candidate = pick((n) => before.has(n));
  const after = literalBoldLines(candidate);

  return after ? pick((n) => before.has(n) && !after.has(n)) : src;
};

// Content between the <Step>s of a <Steps> (verify-mdx only checked the last
// <Steps> of a file before). Walkthrough numbered it like a step, so the next
// step skipped a number. Moves it to the end of the step before it (or the
// start of the first step).
export const stepsChildren = (src) => {
  const tree = src.includes('<Steps') && parse(src);
  const edits = [];
  const lineStart = (offset) => src.lastIndexOf('\n', offset - 1) + 1;
  // indent of the first non-blank line from offset on
  const indentOf = (offset) =>
    src.slice(offset).match(/^\s*?([ \t]*)\S/)[1].length;
  const walk = (node) => {
    if (node.name === 'Steps') {
      const steps = node.children.filter((child) => child.name === 'Step');

      node.children.forEach((child) => {
        if (child.name === 'Step' || isComment(child) || !steps.length) {
          return;
        }

        const from = lineStart(child.position.start.offset);
        const to = child.position.end.offset;
        const before = steps
          .filter((step) => step.position.end.offset < from)
          .pop();
        const trailing = !steps.some(
          (step) => step.position.start.offset > from
        );
        // Content after the last step goes after </Steps> (Gatsby 4 showed it
        // below the steps); other content goes into the step before it, or
        // the first one. Either way it takes the indent of where it lands.
        const step = before || steps[0];
        const target = trailing
          ? indentOf(lineStart(node.position.start.offset))
          : indentOf(src.indexOf('\n', step.position.start.offset) + 1);
        const shift = target - indentOf(from);
        const text = src
          .slice(from, to)
          .split('\n')
          .map((line) =>
            !line.trim()
              ? line
              : shift >= 0
              ? ' '.repeat(shift) + line
              : line.replace(new RegExp(`^[ \\t]{0,${-shift}}`), '')
          )
          .join('\n');
        const at = trailing
          ? node.position.end.offset
          : before
          ? lineStart(src.lastIndexOf('</Step>', before.position.end.offset))
          : src.indexOf('\n', steps[0].position.start.offset);
        const insert = trailing ? `\n\n${text}` : `\n${text}\n`;

        // take the blank line before it too
        const start = /\n[ \t]*\n$/.test(src.slice(0, from))
          ? lineStart(from - 1)
          : from;

        edits.push({ at: start, remove: to - start + 1 });
        edits.push({ at, insert, order: from });
      });
    }

    (node.children || []).forEach(walk);
  };

  if (!tree) {
    return src;
  }

  walk(tree);

  return edits
    .sort((a, b) => b.at - a.at || (b.order || 0) - (a.order || 0))
    .reduce(
      (text, { at, remove = 0, insert = '' }) =>
        text.slice(0, at) + insert + text.slice(at + remove),
      src
    );
};

// The site turns off single-dollar math (remark-math 5 would read prices like
// `$0.40 … $106` as math). Real math written `$C_{est}$` becomes `$$C_{est}$$`,
// which is still inline.
const singleDollarParser = createProcessor({
  remarkPlugins: [
    require('remark-gfm').default,
    require('remark-math').default,
  ],
});
// `_{`, `^{` or a command; translations escape them (`R\_\{growth}`)
const LATEX = /_\\?\{|\^\\?\{|\\[a-zA-Z]/;

export const singleDollarMath = (src) => {
  const tree = LATEX.test(src) && parse(src, singleDollarParser);
  const edits = [];
  const walk = (node) => {
    const { start, end } = node.position || {};
    if (
      node.type === 'inlineMath' &&
      LATEX.test(node.value) &&
      src[start.offset] === '$' &&
      src[start.offset + 1] !== '$'
    ) {
      edits.push(end.offset - 1, start.offset);
    }
    (node.children || []).forEach(walk);
  };

  if (!tree) {
    return src;
  }

  walk(tree);

  return edits
    .sort((a, b) => b - a)
    .reduce((text, at) => `${text.slice(0, at)}$${text.slice(at)}`, src);
};

// Math the translation pipeline escaped as markdown (`R\\_\\{growth}`):
// MDX 1 dropped the escapes before KaTeX, MDX 2 passes math raw, so KaTeX
// fails on it. `\\_\\{` is never meant as LaTeX.
export const mathEscapes = (src) => {
  const tree = src.includes('\\_\\{') && parse(src);
  const edits = [];
  const walk = (node) => {
    if (node.type === 'math' || node.type === 'inlineMath') {
      const { start, end } = node.position;
      if (src.slice(start.offset, end.offset).includes('\\_\\{')) {
        edits.push([start.offset, end.offset]);
      }
    }
    (node.children || []).forEach(walk);
  };

  if (!tree) {
    return src;
  }

  walk(tree);

  return edits
    .reverse()
    .reduce(
      (text, [from, to]) =>
        text.slice(0, from) +
        text.slice(from, to).replace(/\\([_{}])/g, '$1') +
        text.slice(to),
      src
    );
};

export const FIXES = {
  imageImports,
  dntComments,
  inlineCodeLines,
  boldFlanking,
  stepsChildren,
  singleDollarMath,
  mathEscapes,
};

export const fixSource = (src) =>
  Object.entries(FIXES).reduce(
    ({ text, applied }, [name, fix]) => {
      const next = fix(text);
      return {
        text: next,
        applied: next === text ? applied : [...applied, name],
      };
    },
    { text: src, applied: [] }
  );

const CONTENT = ['src/content', 'src/i18n/content', 'src/install'];

const listFiles = (targets) =>
  targets.flatMap((target) =>
    fs.statSync(target).isDirectory()
      ? fs
          .readdirSync(target, { recursive: true })
          .filter((file) => file.endsWith('.mdx'))
          .map((file) => path.join(target, file))
      : [target]
  );

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const counts = {};
  let changed = 0;

  for (const file of listFiles(args.length ? args : CONTENT)) {
    const src = fs.readFileSync(file, 'utf8');
    const { text, applied } = fixSource(src);

    if (applied.length) {
      fs.writeFileSync(file, text);
      changed++;
      applied.forEach((name) => (counts[name] = (counts[name] || 0) + 1));
      console.log(`${file}: ${applied.join(', ')}`);
    }
  }

  console.log(`\n${changed} files changed`, counts);
}
