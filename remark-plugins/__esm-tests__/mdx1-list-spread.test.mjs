import { test } from 'uvu';
import * as assert from 'uvu/assert';
import { createRequire } from 'module';
import { createProcessor } from '@mdx-js/mdx';
import toHtml from 'hast-util-to-html';

const require = createRequire(import.meta.url);
const listSpread = require('../mdx1-list-spread');

const html = (src) => {
  let hast;
  const processor = createProcessor({
    remarkPlugins: [listSpread],
    rehypePlugins: [() => (tree) => void (hast = tree)],
  });
  processor.runSync(processor.parse(src), src);
  return toHtml(hast).replace(/\n/g, '');
};

test('lists are loose and split the way MDX 1 made them', () => {
  // text after a blank line in the last item makes the whole list loose
  assert.is(
    html('* a\n* b\n\n  More\n'),
    '<ul><li><p>a</p></li><li><p>b</p><p>More</p></li></ul>'
  );
  // so does a blank line in an item's code
  assert.is(
    html('* a\n  ```\n  x\n\n  y\n  ```\n* b\n'),
    '<ul><li><p>a</p><pre><code>xy</code></pre></li><li><p>b</p></li></ul>'
  );
  // a line of spaces between items is item content, not a separator
  assert.is(html('* a\n  \n* b\n'), '<ul><li>a</li><li>b</li></ul>');
  assert.is(
    html('* a\n\n* b\n'),
    '<ul><li><p>a</p></li><li><p>b</p></li></ul>'
  );
  // two empty lines end the list
  assert.is(
    html('1. a\n\n\n2. b\n3. c\n'),
    '<ol><li>a</li></ol><ol start="2"><li>b</li><li>c</li></ol>'
  );
});

test.run();
