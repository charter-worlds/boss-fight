---
title: Plotting a pursuit
description: Predict the gap and compare possible replies.
sidebar:
  order: 3
---

The tug and cutter start at speed 2. The cutter has two hull, two fuel and three shells. Each captain chooses one order from the starting position. The default opponent commits first using only public state. The local lab hides that choice during normal play. This is a single-player convention, with no network secrecy.

## Resolve the exchange

**Coast** preserves speed. **Burn** costs a fuel unit. It increases speed by one up to three. Without its tow the tug gains two up to four. **Cut** permanently releases the unmanned cargo and adds one speed. **Jink** spends one fuel, reduces speed by one to a minimum of one and evades gunfire for this turn.

Subtract the tug's new speed from the remaining gate distance. Add tug speed to the old gap, then subtract cutter speed. At a gap of 1–3, **fire** deals one hull damage unless the target jinks. Every shot costs one round, including misses. Both shots resolve even if one disables a ship. A disabled cutter goes adrift.

Example with gap 4 and both at speed 2. Fire while the cutter burns and the gap drops to 3. Fire while the cutter coasts and the gap stays at 4. The same round misses.

## Endings

Check destruction, boarding, arrival and the clock in order. Zero hull sinks a ship. Losing both gives a mutual loss. A live cutter at gap zero or below boards the tug, even at the gate. Arrival with the barge is a rescue. Arriving alone is an escape. Time running out strands the tug.

| Key | Default | Range |
| --- | --- | --- |
| gap | 4 | 1–6 |
| fuel | 3 | 0–6 |
| distance | 10 | 5–16 |
| clock | 5 | 3–7 |
| rounds | 2 | 0–4 |
| hull | 3 | 1–3 |

Try a gap of 2. Before committing, identify a response that makes your shot miss and one that makes the same shot land.
