# Operator guide

- [Play and reset](site/src/content/docs/handbook/index.md)
- [Ground rules](site/src/content/docs/handbook/ground.md) and [pursuit rules](site/src/content/docs/handbook/ship.md)
- [Authoring and CLI](site/src/content/docs/handbook/author.md)
- [Replay recovery, limits and evaluation](site/src/content/docs/handbook/evidence.md)

Before a session, run the four scenario tests with `npm test`. If a known line changes, hold the affected material and compare the earliest differing step with the previous release. Restore the last known-good artifact and its matching replays until the rules change is explained. No background service or database needs recovery.
