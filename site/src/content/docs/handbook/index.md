---
title: Test a turn
description: Start with the Godot demonstration, try the browser lab and check a replay with the toolkit.
sidebar:
  order: 0
---

The knight has two ways to strike the same leg for the same damage. One leaves him in the path of a bite. **What will the enemy do after your move?**

[Follow all six turns](/boss-fight/handbook/quay/) or [pause at the last escape](/boss-fight/?at=23.1#quay).

The Godot film shows a separate prototype. To try a decision yourself, open the [browser lab](/boss-fight/play/). It runs two encounters locally. No sign-in or installation is required.

## Move one piece of cover

Choose **Ground**. Pike carries a shield with one plate. Ellis needs to reach the gate. The gunner is about to fire at Ellis.

1. Preview **Run · Ellis**. Check the destination and the shot before you commit. Selecting a different order costs nothing.
2. Commit, then read the turn log. Use **Undo** to return to the same position.
3. Try **Shield crossing**. Watch the plate count.
4. Select **Move cover to 1**. This resets the encounter with the shelter one station closer. Repeat the two orders.

| Shelter | Ellis runs alone | Pike escorts Ellis |
| --- | --- | --- |
| Station 2 | Ellis reaches cover unharmed. | Pike spends his plate at station 1. |
| Station 1 | Ellis runs past cover and loses one health. | Both men stop behind cover. Pike keeps his plate. |

The gunner chose the same target in all four cases. What changed was where the men stood when the shot arrived.

[See the resolution order and gate rules](/boss-fight/handbook/ground/)

## Keep the tow or save the tug

Choose **Ships**. The cutter has already chosen an order, but you cannot see it yet. Preview **Full burn** and **Cut the tow** and compare the possible gaps. A cut frees the tug and gives up the delivery. Save a replay before changing the starting gap.

[Read the pursuit rules](/boss-fight/handbook/ship/)

## Controls and replays

Use **Tab** or **Shift + Tab** to move between controls, then **Enter** or **Space** to activate a button. In the turn log, **Undo** takes back one order. **Save replay** writes a JSON file. **Open replay** verifies it and restores the recorded position. Keep the file unchanged and under 64 KiB.

**Restart** keeps custom settings. Changing the encounter, changing the position or reloading discards unsaved turns. To vary a single rule, open **Set up a position** beneath the turn log, change one value and start the position.

## Work offline

Install the package with Node.js 22.12 or newer. Open `node_modules/@charter-worlds/boss-fight/dist/boss-fight.html` in Chrome. The lab requires no server.

```sh
npm install @charter-worlds/boss-fight
npx boss-fight play ground engineer guard lift | npx boss-fight replay
```

The command replays three orders and prints the resulting state. Look for `"open": true`. The gate is open, but the men still have to cross.

[Make a position](/boss-fight/handbook/author/) · [Interpret the analysis](/boss-fight/handbook/evidence/)
