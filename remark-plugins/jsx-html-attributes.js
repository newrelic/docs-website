// MDX 1 turned HTML attributes on JSX into React props: a style string into a
// style object (`<td style="text-align:center">`), and names into React's
// (`allowfullscreen` into `allowFullScreen`). MDX 2 passes them as written, so
// React throws on a style string and drops a valueless attribute it doesn't
// know. Names map as hast-util-to-estree maps them for markdown's elements.
const { find, html, svg, hastToReact } = require('property-information');

const camelCase = (property) =>
  property.startsWith('--')
    ? property
    : property
        .replace(/^-ms-/, 'ms-')
        .replace(/-([a-z])/g, (_, c) => c.toUpperCase());

const toObject = (css) =>
  css
    .split(';')
    .map((declaration) => declaration.split(/:(.*)/s).map((s) => s.trim()))
    .filter(([property, value]) => property && value)
    .map(([property, value]) => [camelCase(property), value]);

const literal = (value) => ({ type: 'Literal', value });

const styleObject = (css) => {
  const entries = toObject(css);
  return {
    type: 'mdxJsxAttributeValueExpression',
    value: JSON.stringify(Object.fromEntries(entries)),
    data: {
      estree: {
        type: 'Program',
        sourceType: 'module',
        body: [
          {
            type: 'ExpressionStatement',
            expression: {
              type: 'ObjectExpression',
              properties: entries.map(([key, value]) => ({
                type: 'Property',
                kind: 'init',
                method: false,
                shorthand: false,
                computed: false,
                key: literal(key),
                value: literal(value),
              })),
            },
          },
        ],
      },
    },
  };
};

const walk = (node, schema) => {
  const intrinsic = /^[a-z][a-z0-9]*$/.test(node.name || '');
  if (node.name === 'svg') schema = svg;

  (node.attributes || []).forEach((attribute) => {
    if (attribute.type !== 'mdxJsxAttribute') return;

    if (intrinsic) {
      const info = find(schema, attribute.name);
      if (info.space) {
        attribute.name = hastToReact[info.property] || info.property;
      }
    }

    if (attribute.name === 'style' && typeof attribute.value === 'string') {
      attribute.value = styleObject(attribute.value);
    }
  });

  (node.children || []).forEach((child) => walk(child, schema));
};

module.exports = () => (tree) => walk(tree, html);
