// gatsby-plugin-mdx `mdxOptions`, shared with `yarn verify-mdx` so CI compiles
// content the way the build does.
const remarkPlugins = [
  // remark-parse 8 (MDX 1) only knew `~~strike~~` and never read `$` as math
  [require('remark-gfm').default, { singleTilde: false }],
  [require('remark-math').default, { singleDollarTextMath: false }],
  require('../remark-plugins/mdx1-list-spread'),
  require('../remark-plugins/unwrap-jsx-lines'),
  require('../remark-plugins/lift-blocks'),
  require('../remark-plugins/map-explicit-jsx'),
  require('../remark-plugins/jsx-style-strings'),
];

const rehypePlugins = [
  require('@newrelic/gatsby-theme-newrelic/gatsby/rehype-code-meta'),
  require('rehype-katex').default,
  [require('../rehype-plugins/gatsby-inline-images'), { spacing: '0.5rem' }],
];

module.exports = { remarkPlugins, rehypePlugins };
