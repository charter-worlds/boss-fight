import type { SiteConfig } from '@mcptoolshop/site-theme'

const repoUrl = 'https://github.com/charter-worlds/boss-fight'
export const config = {
  title: 'Boss Fight · A turn-based tactics lab',
  description: 'Watch a six-turn Godot battle, test two opening moves and play two turn-based encounters in the browser.',
  logoBadge: 'B',
  brandName: 'Boss Fight',
  repoUrl,
  handbookUrl: 'handbook/',
  packageUrl: 'https://www.npmjs.com/package/@charter-worlds/boss-fight',
  packageLabel: 'npm',
  footerText: 'MIT · Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a>',
  hero: {
    badge: 'Turn-based tactics lab',
    headline: 'Where do you',
    headlineAccent: 'end your turn?',
    description: 'Cross a floodgate under fire or tow a loaded barge past a cutter. Change a single fact and see whether your opening still works.',
    primaryCta: { href: 'play/', label: 'Play both encounters' },
    secondaryCta: { href: 'handbook/', label: 'Read the Handbook' },
  },
  sections: [],
} satisfies SiteConfig
