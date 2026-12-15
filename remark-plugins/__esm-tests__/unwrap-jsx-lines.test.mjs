import { test } from 'uvu';
import * as assert from 'uvu/assert';
import { createRequire } from 'module';
import { createProcessor } from '@mdx-js/mdx';

const require = createRequire(import.meta.url);
const { remarkPlugins } = require('../../gatsby/mdx-options');

// hast with JSX elements printed as tags
const html = (src) => {
  let hast;
  const processor = createProcessor({
    remarkPlugins,
    rehypePlugins: [() => (tree) => void (hast = tree)],
  });
  processor.runSync(processor.parse(src), src);
  const print = (node) =>
    node.type === 'text'
      ? node.value
      : node.type === 'root'
      ? node.children.map(print).join('')
      : `<${node.tagName || node.name}${(node.attributes || [])
          .map(({ name }) => ` ${name}`)
          .join('')}>${(node.children || []).map(print).join('')}</${
          node.tagName || node.name
        }>`;
  return print(hast).replace(/\n/g, '');
};

test('a JSX line right after a text line shares its paragraph', () => {
  assert.is(
    html('Icon to show.\n<OptionReference>\n  A.B,\n</OptionReference>\n'),
    '<div data-mdx1-p>Icon to show.<OptionReference>A.B,</OptionReference></div>'
  );
  // and nothing in it gets a <p> of its own
  assert.is(
    html('Pick one:\n<ul>\n  <li>**A**: a.</li>\n</ul>\n'),
    '<div data-mdx1-p>Pick one:<ul><li><strong>A</strong>: a.</li></ul></div>'
  );
  assert.is(
    html('Text.\n\n<OptionReference>\n  A.B,\n</OptionReference>\n'),
    '<p>Text.</p><OptionReference><p>A.B,</p></OptionReference>'
  );
});

test.run();
