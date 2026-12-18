import { test } from 'uvu';
import * as assert from 'uvu/assert';
import { createRequire } from 'module';
import { compileSync, createProcessor, runSync } from '@mdx-js/mdx';

const require = createRequire(import.meta.url);
const { remarkPlugins } = require('../../gatsby/mdx-options');
const runtime = require('react/jsx-runtime');
const { createElement } = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

const render = (src) => {
  const code = String(
    compileSync(src, { remarkPlugins, outputFormat: 'function-body' })
  );
  const { default: Content } = runSync(code, runtime);
  return renderToStaticMarkup(createElement(Content));
};

// each JSX element's attribute names, after the remark plugins
const names = (src) => {
  let hast;
  const processor = createProcessor({
    remarkPlugins,
    rehypePlugins: [
      () => (tree) => {
        hast = tree;
      },
    ],
  });
  processor.runSync(processor.parse(src), src);
  const out = [];
  const walk = (node) => {
    if (node.attributes) {
      out.push(`${node.name}: ${node.attributes.map((a) => a.name).join(' ')}`);
    }
    (node.children || []).forEach(walk);
  };
  walk(hast);
  return out;
};

test('a YouTube embed keeps allowfullscreen', () => {
  assert.match(
    render(
      '<iframe\n  src="https://www.youtube.com/embed/x"\n  frameborder="0"\n  allowfullscreen\n/>\n'
    ),
    'allowfullscreen=""'
  );
});

test('HTML and SVG elements take React names; components keep theirs', () => {
  assert.equal(
    names(
      '<div class="a" tabindex="0" data-x="1" aria-label="b">\n  <svg viewbox="0 0 1 1" stroke-width="2" />\n</div>\n\n<Foo allowfullscreen class="c" />\n'
    ),
    [
      'div: className tabIndex data-x aria-label',
      'svg: viewBox strokeWidth',
      'Foo: allowfullscreen class',
    ]
  );
});

test('a style string becomes a style object', () => {
  assert.match(
    render('<div style="text-align: center; --gap: 2px">x</div>\n'),
    'style="text-align:center;--gap:2px"'
  );
});

test.run();
