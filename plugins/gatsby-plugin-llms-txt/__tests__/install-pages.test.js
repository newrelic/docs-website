// Every real install page (src/install/config/*.yaml): for every set of
// dropdown answers a reader can reach, the steps the live page shows must be
// exactly the steps whose "Applies when" line - parsed from the generated
// .md text, the way an agent reads it - is true, in the same order.
//
// The "live page" side is a port of renderStep() in
// src/pages/install/{installConfig.agentName}.js. If that logic changes,
// change render() below with it.
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const unified = require('unified');
const remarkParse = require('remark-parse');
const remarkMdx = require('remark-mdx');
const remarkMdxjs = require('remark-mdxjs');
const remarkMath = require('remark-math');
const visit = require('unist-util-visit');
const { frontmatter } = require('../../../scripts/utils/frontmatter');
const {
  installConfigToMarkdown,
  mdxToCleanMarkdown,
} = require('../lib/helpers');

const ROOT = path.join(__dirname, '../../..');
// The mdxAST gatsby-plugin-mdx 3 hands the plugin (utils/gen-mdx.js): the
// parsers of createMdxAstCompiler (remark-parse, remark-mdx, remark-mdxjs;
// src/install has no footnotes) plus the site's remarkPlugins (remark-math,
// gatsby-config.js), over the body with `export const _frontmatter`
// appended. Built directly so this also runs on @mdx-js/mdx 2 (Gatsby 5),
// which dropped createMdxAstCompiler.
const mdxParser = unified()
  .use(remarkParse)
  .use(remarkMdx)
  .use(remarkMdxjs)
  .use(remarkMath);
const CONFIG_DIR = path.join(ROOT, 'src/install/config');

const mdxOf = (filePath) => {
  const file = filePath && path.join(ROOT, filePath);
  if (!file || !fs.existsSync(file)) return null;
  const { attributes, body } = frontmatter(fs.readFileSync(file, 'utf8'));
  return {
    frontmatter: attributes,
    mdxAST: mdxParser.parse(
      `${body}\n\nexport const _frontmatter = ${JSON.stringify(attributes)}`
    ),
  };
};

// Same shape gatsby-source-install-config resolves for the plugin's query.
const loadConfig = (file) => {
  const c = yaml.load(fs.readFileSync(path.join(CONFIG_DIR, file), 'utf8'));
  return {
    ...c,
    intro: { mdx: mdxOf(c.introFilePath) },
    whatsNext: { mdx: mdxOf(c.whatsNextFilePath) },
    steps: c.steps.map((s) => ({
      ...s,
      mdx: mdxOf(s.filePath),
      overrides: (s.overrides || []).map((o) => ({
        ...o,
        mdx: mdxOf(o.filePath),
      })),
    })),
  };
};

// ---- the live page ----
const render = (step, answers) => {
  const matches = ({ optionType, options }) =>
    answers[optionType] !== undefined &&
    options.some(({ value }) => value === answers[optionType]);
  let shouldNotRender = false;
  for (const o of step.overrides || []) {
    const isOverridden = o.selectedOptions.every(matches);
    if (isOverridden && o.isConditionalStep) return step;
    if (isOverridden) return o.skip ? null : o;
    if (o.isConditionalStep) shouldNotRender = true;
  }
  return shouldNotRender ? null : step;
};
const shownSteps = (config, answers) =>
  config.steps.map((s) => render(s, answers)).filter((s) => s && s.mdx);

// Every answer set a reader can end up with: answer each displayed,
// unanswered dropdown in turn until none is left.
const answerPaths = (config) => {
  const values = Object.fromEntries(
    config.appInfo.map((a) => [a.optionType, a.options.map((o) => o.value)])
  );
  const asks = ({ mdx }) => {
    const fm = mdx.frontmatter || {};
    if (fm.componentType === 'appInfoConfigOption') return [fm.optionType];
    if (fm.componentType === 'appInfoConfig') return Object.keys(values);
    return [];
  };
  const paths = [];
  const walk = (answers) => {
    const next = shownSteps(config, answers)
      .flatMap(asks)
      .find((t) => values[t] && answers[t] === undefined);
    if (!next) return paths.push(answers);
    values[next].forEach((v) => walk({ ...answers, [next]: v }));
  };
  walk({});
  return paths;
};

// ---- the .md, read as an agent would ----
// Grammar (what installConfigToMarkdown emits):
//   expr   := group (' OR ' group)*        group := '(' inner ')' | inner
//   inner  := 'none of these match: ' '(' conj ')' ('; (' conj ')')* | conj
//   conj   := clause (' AND ' clause)*
//   clause := '[' question '] is ' ('any answer' | 'not answered'
//             | '"' answer '"' (' or "' answer '"')* [', or is not answered'])
const parseCondition = (s, resolve) => {
  let i = 0;
  const peek = (t) => s.startsWith(t, i);
  const eat = (t) => {
    if (!peek(t)) throw new Error(`expected '${t}' at "${s.slice(i, i + 40)}"`);
    i += t.length;
  };
  const until = (ch) => {
    const j = s.indexOf(ch, i);
    const out = s.slice(i, j);
    i = j + 1;
    return out;
  };
  const clause = () => {
    eat('[');
    const { type, valueOf } = resolve(until(']'));
    eat(' is ');
    if (peek('any answer')) {
      eat('any answer');
      return (a) => a[type] !== undefined;
    }
    if (peek('not answered')) {
      eat('not answered');
      return (a) => a[type] === undefined;
    }
    const vals = [];
    do {
      if (vals.length) eat(' or ');
      eat('"');
      vals.push(valueOf(until('"')));
    } while (peek(' or "'));
    const orUnanswered = peek(', or is not answered');
    if (orUnanswered) eat(', or is not answered');
    return (a) =>
      (orUnanswered && a[type] === undefined) || vals.includes(a[type]);
  };
  const conj = () => {
    const cs = [clause()];
    while (peek(' AND ')) {
      eat(' AND ');
      cs.push(clause());
    }
    return (a) => cs.every((f) => f(a));
  };
  const inner = () => {
    if (!peek('none of these match: ')) return conj();
    eat('none of these match: ');
    const cs = [];
    do {
      if (cs.length) eat('; ');
      eat('(');
      cs.push(conj());
      eat(')');
    } while (peek('; ('));
    return (a) => !cs.some((f) => f(a));
  };
  const group = () => {
    if (!peek('(')) return inner();
    eat('(');
    const f = inner();
    eat(')');
    return f;
  };
  const gs = [group()];
  while (peek(' OR ')) {
    eat(' OR ');
    gs.push(group());
  }
  if (i !== s.length) throw new Error(`trailing text "${s.slice(i)}"`);
  return (a) => gs.some((f) => f(a));
};

// A question label in a condition must name exactly one dropdown, and each
// answer exactly one of its options - otherwise an agent can't tell which
// question the condition is about.
const resolver = (md, config) => {
  const byLabel = {};
  for (const m of md.matchAll(
    /^Answer \[(.+)\] with one of:\n\n((?:- .*\n)+)/gm
  )) {
    const names = m[2]
      .trim()
      .split('\n')
      .map((l) => l.slice(2));
    let cands = config.appInfo.filter(
      (a) =>
        a.options.length === names.length &&
        a.options.every((o, k) => o.displayName === names[k])
    );
    if (cands.length > 1) {
      cands = cands.filter(
        (a) =>
          m[1] === (a.placeholder || '').replace(/:\s*$/, '') ||
          m[1].endsWith(`(${a.optionType})`)
      );
    }
    expect({ label: m[1], dropdowns: cands.length }).toEqual({
      label: m[1],
      dropdowns: 1,
    });
    byLabel[m[1]] = cands[0];
  }
  return (label) => {
    const dropdown = byLabel[label];
    expect({ label, known: !!dropdown }).toEqual({ label, known: true });
    return {
      type: dropdown.optionType,
      valueOf: (name) => {
        const hits = dropdown.options.filter((o) => o.displayName === name);
        expect({ label, name, options: hits.length }).toEqual({
          label,
          name,
          options: 1,
        });
        return hits[0].value;
      },
    };
  };
};

const sectionsOf = (md, config) => {
  const resolve = resolver(md, config);
  return md
    .split(/^## /m)
    .filter((p) => /^Step \d+: /.test(p))
    .map((p) => {
      const cond = p.match(/^\*\*Applies when:\*\* (.+)$/m);
      return {
        heading: p.slice(0, p.indexOf('\n')).replace(/^Step \d+: /, ''),
        body: p.slice(p.indexOf('\n')),
        applies: cond ? parseCondition(cond[1], resolve) : () => true,
      };
    });
};

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const opening = (mdx) =>
  mdx.mdxAST ? norm(mdxToCleanMarkdown(mdx.mdxAST, 3)).slice(0, 80) : '';

const configs = fs.readdirSync(CONFIG_DIR).filter((f) => f.endsWith('.yaml'));

test('there are install pages to check', () => {
  expect(configs.length).toBeGreaterThan(20);
});

test.each(configs)(
  '%s: the .md shows the same steps as the live page for every answer path',
  (file) => {
    const config = loadConfig(file);
    const md = installConfigToMarkdown(config, 'https://docs.newrelic.com');
    const sections = sectionsOf(md, config);

    for (const answers of answerPaths(config)) {
      const expected = shownSteps(config, answers).map(({ mdx }) => ({
        heading: norm(mdx.frontmatter?.headingText || ''),
        opening: opening(mdx),
      }));
      const actual = sections
        .filter((s) => s.applies(answers))
        .map((s, k) => ({
          heading: norm(s.heading),
          // the section must hold that step's own content, not just its title
          opening:
            expected[k] && norm(s.body).includes(expected[k].opening)
              ? expected[k].opening
              : norm(s.body).slice(0, 80),
        }));
      expect({ answers, steps: actual }).toEqual({ answers, steps: expected });
    }
  }
);

test.each(configs)(
  '%s: the .md has no leaked MDX export, stray code fence or relative link',
  (file) => {
    const md = installConfigToMarkdown(
      loadConfig(file),
      'https://docs.newrelic.com'
    );
    const found = { esm: [], fences: [], relative: [] };
    visit(unified().use(remarkParse).parse(md), (n) => {
      if (n.type === 'text' && n.value.includes('export const'))
        found.esm.push(n.value);
      if (n.type === 'code' && /^\s*```/m.test(n.value))
        found.fences.push(n.value);
      if (n.type === 'link' && /^\/(?!\/)/.test(n.url))
        found.relative.push(n.url);
    });
    expect(found).toEqual({ esm: [], fences: [], relative: [] });
  }
);
