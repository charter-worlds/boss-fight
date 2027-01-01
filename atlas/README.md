# boss-fight: how it works

Mapped at 2027-01-01 from commit e8f464f by Atlas 1.29.0.

## What this is

Boss Fight lets designers play and replay turn-based encounters and compare how a change to the starting position affects the outcome. Publishing requires a manual run on a matching version tag. (written by a person)

12 parts, mostly JavaScript (19 files), Astro (3), CSS (3), TypeScript (2) and HTML (1). Work enters through 5 doors; the busiest is Handbook and coverage, which reaches 9 parts. It publishes a package to npm, chosen at run time. It deploys a site to GitHub Pages. People run boss-fight.

## What changed since 2027-01-01 (a96c93a)

- Handbook and coverage now also runs site/scripts/check-landing.mjs.
- site/src/content/docs/handbook/quay.md is now read by scripts/check-pack.js.
- 5 files added and 25 changed content, across 5 parts.

## What comes in

1. **Handbook and coverage.** On a pull request; on a push to main; or by hand. Runs scripts/build.js, site/scripts/check-landing.mjs, site/scripts/check.mjs and 9 more.
2. **CI.** On a pull request; on a push to main. Runs scripts/check-pack.js, src/cli.js and test/.
3. **Publish Boss Fight to npm.** By hand. On a tag push, it runs scripts/check-pack.js, src/cli.js and test/.
4. **@charter-worlds/boss-fight** (the package's entry, not published from here). Loads src/index.js.
5. **boss-fight** (a command people run). Runs src/cli.js.

## What happens through Handbook and coverage

1. The workflow runs scripts/build.js in scripts, 7 files in the site, and test/ in test.
2. That reaches lab (1 file) and src (1 file).
3. That reaches bench (1 file), core (1 file), ground (1 file) and ship (1 file).
4. It writes to dist/ and site/dist/, which are not tracked.
5. It runs git.
6. It deploys the site on a push to main or by hand.

## Who reads the results

Handbook and coverage writes only to dist/ and site/dist/, which are not tracked.

## The other doors

**CI** runs scripts/check-pack.js, src/cli.js and test/, reaches bench, core, ground and ship, and uploads coverage to Codecov.

**Publish Boss Fight to npm** runs scripts/check-pack.js, src/cli.js and test/ on a tag push, reaches bench, core, ground and ship, and publishes a package to npm, chosen at run time.

**@charter-worlds/boss-fight** (the package's entry, not published from here) loads src/index.js and reaches bench, core, ground and ship.

**boss-fight** (a command people run) runs src/cli.js and reaches bench, core, ground and ship.

## What breaks what

- **core** is imported by 4 parts (bench, ground, ship, src) and sits on the path of 5 doors.
- **src** is imported by 3 parts (lab, scripts, the site), and by 1 more only from tests; it sits on the path of 5 doors.
- **bench** is imported by 1 part (src) and sits on the path of 5 doors.
- **ground** is imported by 1 part (src) and sits on the path of 5 doors.
- **ship** is imported by 1 part (src) and sits on the path of 5 doors.
- **lab** is imported by 1 part (scripts) and sits on the path of 1 door.
- **scripts** is imported by no other part and sits on the path of 3 doors.
- **test** is imported by no other part and sits on the path of 3 doors.

## What tends to change together

No two source files changed together often enough to name.

Window: 180 days; a pair counts from 3 shared commits, since the window holds fewer than 30 qualifying commits.

## What no test touches

- **lab** is imported by no test.
- **scripts** is imported by no test.

## Written but never read

No place this map can see is written, so none goes unread.

## Helpers that look duplicated

No two parts export a helper that looks alike.

## Generated, never hand-edited

Nothing in this repository writes to a tracked place this map can see.

## Hand-authored

People write .github/, the repository root and site/. Nothing in this repository writes to them. The data in docs/ is written by no code this map names.

## Where to start

.github/workflows/pages.yml → site/scripts/check.mjs → src/index.js → packages/core/index.js

Read those in order to follow one pull request end to end.

## What this map cannot see

- 1 import could not be resolved: `scripts/check-pack.js` imports a path built at run time.
- 1 read uses a path built at run time and is not named here.
- 3 writes go to places this repository does not track, so they are not listed as generated.
- 4 reads go to a temporary directory, not to this repository.
- 3 reads go to the directory the command is run in (site/), not to this repository.
- 1 write goes to a path its caller passes, not to this repository.
- 5 commands are built at run time and not followed.
- Statistics confidence is low: fewer than 30 qualifying commits in the window, and fewer than 25 source files reach 10 revisions.

Regenerate with `npx --yes @dogfood-lab/atlas map`.
