# Working on Boss Fight

Use Node 24 to build both the toolkit and the site. Run `npm ci`, `npm ci --prefix site`, `npm run verify`, `npm run coverage`, `npm run build --prefix site` and `node site/scripts/check.mjs`. The last check uses installed Chrome in headless mode. The two lockfiles are independent. Commit both when dependencies change.

Bring a minimal position to each rules change. Test a legal order, its cost, its refusal and the result after replay. Recompute every published position. If an existing record gains a different meaning, introduce a new format or preserve the prior resolver.

## Diagnostics

Commands write normal results on stdout. Redirect stdout for quiet operation. Errors are always fixed JSON on stderr with code, message and hint. The CLI has no verbose or debug modes and never includes raw input or stack traces. Exit 0 means success, 1 means input error, 2 means runtime failure. There is no partial success.

## Release

Ship the single root archive from `npm pack`, the standalone lab and a CycloneDX inventory with checksums through GitHub Releases. All workspaces are private to the monorepo. Verify the tag against `node src/cli.js --version`, build from a clean checkout, install the tarball into an empty project and repeat the example in the handbook.
