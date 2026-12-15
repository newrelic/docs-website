import { expect } from 'expect';
import { test } from 'uvu';

import {
  boldFlanking,
  dntComments,
  fixSource,
  imageImports,
  inlineCodeLines,
  singleDollarMath,
  stepsChildren,
} from '../index.mjs';

const fence = "```js\nimport a from 'images/a.webp'\n<DNT>/* x */</DNT>\n```";

test('image imports become static paths, not in code', () => {
  const src = `import pic from 'images/a.webp'\n\n<img src={pic} />\n\n${fence}\n`;

  expect(imageImports(src)).toEqual(
    `\n<img src="/images/a.webp" />\n\n${fence}\n`
  );
});

test('comments in DNT get their braces back', () => {
  expect(dntComments('Text. <DNT>/* &lt;img /&gt; */</DNT>')).toEqual(
    'Text. {/* &lt;img /&gt; */}'
  );
});

test('InlineCode split over lines goes back on one line', () => {
  expect(
    inlineCodeLines(
      '* Start it:\n  <InlineCode>\n  sudo start\n  </InlineCode>'
    )
  ).toEqual('* Start it: <InlineCode>sudo start</InlineCode>');
  expect(
    inlineCodeLines('<figcaption>\n<InlineCode>\nSELECT\n</InlineCode> example')
  ).toEqual('<figcaption>\n<InlineCode>SELECT</InlineCode> example');
});

test('bold MDX 2 shows as asterisks is fixed, valid bold is not', () => {
  expect(boldFlanking('Under the <DNT>**Alerts **</DNT> menu.')).toEqual(
    'Under the <DNT>**Alerts** </DNT> menu.'
  );
  expect(boldFlanking('* **有効な保持期間：**これは')).toEqual(
    '* <strong>有効な保持期間：</strong>これは'
  );
  // MDX 2 already bolds all of it, so leave it
  expect(boldFlanking('* **TimeTrace.**str** recursion**')).toEqual(
    '* **TimeTrace.**str** recursion**'
  );
  expect(boldFlanking('**ok** and `**code**`')).toEqual(
    '**ok** and `**code**`'
  );
});

test('content between steps moves into the step before it', () => {
  const src = '<Steps>\n  <Step>\n    One\n  </Step>\n\n  Stray.\n</Steps>\n';

  expect(stepsChildren(src)).toEqual(
    '<Steps>\n  <Step>\n    One\n\n  Stray.\n  </Step>\n</Steps>\n'
  );
});

test('single-dollar LaTeX becomes double-dollar, prices stay text', () => {
  expect(singleDollarMath('* $C_{est}$ = cores, costs $0.40 or $106')).toEqual(
    '* $$C_{est}$$ = cores, costs $0.40 or $106'
  );
});

test('fixes are idempotent', () => {
  const src =
    "import pic from 'images/a.webp'\n\n<img src={pic} />\n\n* **有効：**これは <DNT>/* x */</DNT>\n";
  const { text } = fixSource(src);

  expect(fixSource(text)).toEqual({ text, applied: [] });
});

test.run();
