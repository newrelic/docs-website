// Shadows the theme's constants to add a Knowledge tab after Docs in the global header.
const base = require('@newrelic/gatsby-theme-newrelic/src/utils/constants');

const NR_SITES = { ...base.NR_SITES, KNOWLEDGE: 'KNOWLEDGE' };
const HEADER_LINKS = new Map();
base.HEADER_LINKS.forEach((link, site) => {
  HEADER_LINKS.set(site, link);
  if (site === NR_SITES.DOCS) {
    HEADER_LINKS.set(NR_SITES.KNOWLEDGE, {
      text: 'Knowledge',
      href: '/docs/kb/',
    });
  }
});

module.exports = { ...base, NR_SITES, HEADER_LINKS };
