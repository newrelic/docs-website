// `<td style="text-align:center">`: MDX 1 turned a style string on JSX into a
// style object, as for HTML. MDX 2 passes the string, and React throws on it.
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

const walk = (node) => {
  (node.attributes || []).forEach((attribute) => {
    if (attribute.name !== 'style' || typeof attribute.value !== 'string') {
      return;
    }

    const entries = toObject(attribute.value);
    attribute.value = {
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
  });

  (node.children || []).forEach(walk);
};

module.exports = () => walk;
