---
title: Replays and analysis
description: Read and challenge the result of a search.
sidebar:
  order: 5
---

The bench walks each player order against one state-based opponent. It counts distinct complete order sequences. Two sequences that reach the same outcome still count twice. Search stops with an error if it would exceed 100,000 nodes by default.

The opening rows show complete rescues, leaves, score and a witness line. Shortest and longest count turns to any ending. The best line uses the highest terminal score with ties resolved by order listing. No search result certifies difficulty or tells you how a human would play.

## Change the priorities

The ground score adds 100 for a rescue, 10 per health, one per round or plate and three for a disabled gun. Ship scoring adds 200 for delivery or 100 for escape alone, 10 per remaining hull, one per fuel or round and five for disabling the cutter.

Try valuing tug survival and condition before the barge. This changes only the evaluation.

```js
import { ship, survey } from './src/index.js'
const owner = { ...ship, score: s =>
  (['rescued', 'escaped'].includes(s.result) ? 100 : 0)
  + s.hull * 10 + Number(s.result === 'rescued') }
console.log(survey(owner, { gap: 2 }).line)
```

## Investigate a disagreement

A boss-fight/1 record contains lane, normalized config and ordered steps. Each step includes the player's order id, actual reply, resulting state and events. Replay re-executes both orders, then compares each field. It accepts another legal captain's choices. A resumed partial record switches to the default opponent for future turns.

If a file fails, keep the original, check its size and format and use the matching release. A DRIFT error means recomputation disagreed. A RECORD error means the version or structure is unsupported. For an illegal order, inspect a shorter valid prefix with replay. Rerun a large analysis with fewer turns after LIMIT. No record authenticates a player or grants campaign rewards.
