# What makes a second attempt interesting?

## Research grounding

1. Marc Lanctot et al. (2019), [OpenSpiel, §3.1.1](https://arxiv.org/pdf/1908.09453#page=10). In the sequential representation of simultaneous play, the second chooser cannot see the first order. Lock the cutter's decision before accepting input.
2. Daniel Hernandez et al. (2020), [Metagame Autobalancing for Competitive Multiplayer Games, §VII](https://arxiv.org/pdf/2006.04419#page=7). One fair-balancing configuration produced bouts that could end in one or two hits. Preserve turn counts and examples of short defeats alongside wins.
3. Alex Kale, Matthew Kay and Jessica Hullman (2020), [Visual Reasoning Strategies for Effect Size Judgments and Decisions](https://arxiv.org/abs/2007.14516). Adding means to uncertainty displays slightly biased decisions in their experiment. In a duel without calibrated probabilities, list the individual replies and separate fixed costs from conditional effects.

## Design bets

The following are testable game design proposals. The papers do not establish that either scenario is fun.

- **Ground.** A visible target gives you time to arrange protection. An intact shield and an adjacent bearer are both required. Both people have to escape. Compare the same crossing with one piece of cover moved.
- **Ships (1, 3).** Orders share a starting snapshot. Apply thrust before measuring gun range. Exchange fire before resolving damage. A simultaneous kill must survive replay. Changing the opponent's private choice must leave previews identical.
- **Bench (2).** Enumerate every player line against one deterministic captain, retaining a witness per opening. Read the opposing orders too. A winning path shows possibility. Path counts depend on branching and are unsuitable as human win probabilities.

The host supplies a position at the beginning and consumes a finished record at the end. Keep campaign inventory, employment, dialogue, rendering and save authority in the host. A replay is a checkable account of a fight, never permission to apply rewards twice.
