import { test } from 'uvu';
import * as assert from 'uvu/assert';
import { createRequire } from 'module';
import { createProcessor } from '@mdx-js/mdx';

const require = createRequire(import.meta.url);
const { remarkPlugins, rehypePlugins } = require('../../gatsby/mdx-options');

// hast with JSX elements printed as tags
const html = (src, newlines = false) => {
  let hast;
  const processor = createProcessor({
    remarkPlugins,
    rehypePlugins: [...rehypePlugins, () => (tree) => void (hast = tree)],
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
  return newlines ? print(hast) : print(hast).replace(/\n/g, '');
};

test('a JSX line right after a text line shares its paragraph', () => {
  assert.is(
    html('Icon to show.\n<OptionReference>\n  A.B,\n</OptionReference>\n'),
    '<div data-mdx1-p>Icon to show.<OptionReference>A.B,</OptionReference></div>'
  );
  // any component joined that way makes it a <div> (no <div> in a <p>)
  assert.is(
    html('Watch this:\n<Video id="x"/>\n'),
    '<div data-mdx1-p>Watch this:<Video id></Video></div>'
  );
  // an inline one keeps the <p>
  assert.is(
    html('Log table:\n<img src="x" />\n'),
    '<p>Log table:<img src></img></p>'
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

test('a hard break takes its line ending, as in MDX 1', () => {
  assert.is(
    html('Icon.\n<OptionReference>\n  A,  \n  B,\n</OptionReference>\n', true),
    '<div data-mdx1-p>Icon.\n<OptionReference>A,<br></br>B,</OptionReference></div>'
  );
});

test.run();
