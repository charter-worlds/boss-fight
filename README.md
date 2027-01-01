<p align="center">
  <a href="README.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.it.md">Italiano</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="https://raw.githubusercontent.com/mcp-tool-shop-org/brand/main/logos/boss-fight/readme.png" alt="Boss Fight" width="400"></p>

<p align="center">
  <a href="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml"><img src="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://codecov.io/gh/charter-worlds/boss-fight"><img src="https://codecov.io/gh/charter-worlds/boss-fight/branch/main/graph/badge.svg" alt="Coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT"></a>
  <a href="https://charter-worlds.github.io/boss-fight/"><img src="https://img.shields.io/badge/lab-play-995022" alt="Play Boss Fight"></a>
</p>

# Boss Fight

A turn-based tactics toolkit for ground encounters and ship duels. Play a position, change one fact and compare the resulting turns.

[Play in your browser](https://charter-worlds.github.io/boss-fight/play/) · [Handbook](https://charter-worlds.github.io/boss-fight/handbook/) · [GitHub releases](https://github.com/charter-worlds/boss-fight/releases)

## Two encounters

- **The lockhouse**. Escort an engineer across a floodgate under fire. A shield works only while the two men move together. Move the cover and try the crossing again.
- **The last tow**. Bring a salvage barge through a closing gate. Both captains plot orders in secret. Cutting the tow can save the tug at the cost of the delivery.

## Quick start

Use Node.js 22.12 or newer on Windows or Linux. Install the toolkit and play three orders. The second command reads the record back and checks every turn.

```sh
npm install @charter-worlds/boss-fight
npx boss-fight play ground engineer guard lift | npx boss-fight replay
npx boss-fight analyze ship
```

Open `node_modules/@charter-worlds/boss-fight/dist/boss-fight.html` in a browser for offline play. Select an order to preview it, then commit. Save a replay to inspect it later. Opening analysis reveals solutions.

## Toolkits

The four workspaces share one JavaScript entry point. Use the core to run and replay turns, the ground and ship rules to define legal actions, and the bench to enumerate lines against a fixed opponent. Counts describe this ruleset and opponent. Human difficulty still needs playtesting.

```js
import { match, ship } from '@charter-worlds/boss-fight'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[Design notes](docs/design.md) · [Testing](CONTRIBUTING.md) · [Changes](CHANGELOG.md)

## Security and threat model

The browser reads only a replay you select and downloads a file on request. The CLI reads arguments, standard input and its package version. Play requires no account, network access or elevated permissions. No telemetry. Replays contain public game state and orders. Keep private information out of them. See [security](SECURITY.md).

<p align="center">Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a></p>
