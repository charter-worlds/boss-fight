# Release checks

| Surface | Reproduction | Acceptance |
| --- | --- | --- |
| Ground, ships, replay, CLI | npm run coverage | At least 90% line coverage |
| Both browser encounters | node site/scripts/check.mjs | Four rescues plus replay round trips in offline Chrome |
| Package | node scripts/check-pack.js | Install offline, run the CLI and import its record |
| Help and build | npm run verify | Tests, help, two reports, offline page and archive dry run |
| Documentation | npm run build --prefix site | Landing page, handbook, playable lab and Pagefind |
| Release hygiene | npx @mcptoolshop/shipcheck audit | Hard gates A–D |

The initial release has no runtime dependencies outside the four local workspaces. The npm archive includes the four workspaces. See [the checklist](SHIP_GATE.md) for gate applicability.
