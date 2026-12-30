import type { SiteConfig } from '@mcptoolshop/site-theme'

const repoUrl = 'https://github.com/charter-worlds/boss-fight'
export const config = {
  title: 'Boss Fight · A turn-based tactics lab',
  description: 'Play two turn-based encounters, change the starting position and inspect every order.',
  logoBadge: 'B',
  brandName: 'Boss Fight',
  repoUrl,
  handbookUrl: 'handbook/',
  packageUrl: repoUrl + '/releases',
  packageLabel: 'Releases',
  footerText: 'MIT · Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a>',
  hero: {
    badge: 'Turn-based tactics lab',
    headline: 'One order.',
    headlineAccent: 'Two lives.',
    description: 'Cross a floodgate under fire or tow a loaded barge past a cutter. Change a single fact and see whether your opening still works.',
    primaryCta: { href: 'play/', label: 'Play both encounters' },
    secondaryCta: { href: 'handbook/', label: 'Read the Handbook' },
  },
  sections: [],
} satisfies SiteConfig
