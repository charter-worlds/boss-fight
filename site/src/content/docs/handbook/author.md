---
title: Make a position
description: Use the CLI, supply a policy and inspect a replay.
sidebar:
  order: 4
---

From a checkout, use Node.js 22.12 or newer. The modules have no runtime dependencies. Install the locked development tools to build the offline page.

```sh
npm ci
npm run build
node src/cli.js --help
node src/cli.js play ship fire fire --config '{"gap":2}' > duel.json
node src/cli.js replay < duel.json
node src/cli.js analyze ground --config '{"shelter":1}'
```

These examples use a POSIX shell. In PowerShell 7, pipe the output of play directly into replay or use `Get-Content -Raw duel.json | node src/cli.js replay`. For the packaged command, install the release archive in an empty folder with `npm install ./charter-worlds-boss-fight-1.0.0.tgz` and use `npx --no-install boss-fight --help`.

## A different captain

```js
import { match, ship, replay, survey } from './src/index.js'

const chase = state => {
  const legal = ship.replies(state)
  return legal.includes('burn') ? 'burn' : ship.choose(state)
}
const duel = match(ship, { gap: 2 }, chase)
const options = duel.options()
const step = duel.commit('fire')
console.log(options, step.events)
const restored = replay(duel.record())
console.log(restored.state, survey(ship, { gap: 2 }, chase))
```

The policy receives the public state before the user chooses. It must return a legal opposing order. Keep it deterministic for analysis. Preview outcomes enumerate possible replies without exposing the chosen one. Commit rejects illegal orders without advancing state.

## Write a lane

Use a unique string id. Supply pure functions for start(config), orders(state), replies(state), choose(state), resolve(state, orderId, replyId) and score(finalState). Commands carry an id, a label and a cost description. Return plain JSON state with config, turn and a result that is null while live. Resolve returns a new state and an array of event strings. Always supply a legal move until the result is terminal.

Use match and restore with your lane. The built-in CLI and illustrated boards understand ground and ship only. Keep host inventory and reward decisions in the application that owns the campaign.
