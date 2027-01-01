<p align="center">
  <a href="README.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.it.md">Italiano</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="docs/mark.png" alt="Boss Fight" width="400"></p>

# Boss Fight

A turn-based tactics toolkit for ground encounters and ship duels. Play a position, change one fact and compare the resulting turns.

[Play in your browser](https://charter-worlds.github.io/boss-fight/play/) · [Handbook](https://charter-worlds.github.io/boss-fight/handbook/) · [GitHub releases](https://github.com/charter-worlds/boss-fight/releases)

## Two encounters

- **The lockhouse**. Escort an engineer across a floodgate under fire. A shield works only while the two men move together. Move the cover and try the crossing again.
- **The last tow**. Bring a salvage barge through a closing gate. Both captains plot orders in secret. Cutting the tow can save the tug at the cost of the delivery.

## Quick start

Open the standalone HTML file from a release in a modern browser. The command line requires Node.js 22.12 or newer on Windows or Linux. Run these commands in a checkout.

```sh
npm ci
npm run build
node src/cli.js play ground engineer guard lift | node src/cli.js replay
node src/cli.js analyze ship
```

Open `dist/boss-fight.html` for offline play. Select an order to preview it, then commit. Save a replay to inspect it later. Opening analysis reveals solutions.

## Toolkits

The four workspaces share one JavaScript entry point. Use the core to run and replay turns, the ground and ship rules to define legal actions, and the bench to enumerate lines against a fixed opponent. Counts describe this ruleset and opponent. Human difficulty still needs playtesting.

```js
import { match, ship } from './src/index.js'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[Design notes](docs/design.md) · [Testing](CONTRIBUTING.md) · [Changes](CHANGELOG.md)

## Security and threat model

The browser reads only a replay you select and downloads a file on request. The CLI reads arguments, standard input and its package version. Play requires no account, network access or elevated permissions. No telemetry. Replays contain public game state and orders. Keep private information out of them. See [security](SECURITY.md).
