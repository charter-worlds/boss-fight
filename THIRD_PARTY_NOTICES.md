# Third-Party Notices

**Boss Fight** (`@charter-worlds/boss-fight`) is licensed under the [MIT License](LICENSE) (`Copyright (c) 2026 MCP Tool Shop`).

This document records the third-party license boundary for the published npm package, its root development lockfile (`package-lock.json`), and the private documentation/landing site lockfile (`site/package-lock.json`).

---

## Published npm Package (`@charter-worlds/boss-fight`)

- **Zero runtime dependencies:** `package.json` declares no `"dependencies"`.
- **Workspace packages:** All four workspace packages (`packages/bench`, `packages/core`, `packages/ground`, `packages/ship`, `1.0.0`) are licensed under **MIT**.
- **Root development lockfile (`package-lock.json`):** Contains `27` **MIT**-licensed entries (`esbuild@0.28.2` and `26` optional platform `@esbuild/*@0.28.2` binaries under `"devDependencies"`). Build scripts and `esbuild` binaries are excluded from the published npm archive and the standalone `dist/boss-fight.html` bundle.
- **Zero `LGPL-3.0-or-later` / `MPL-2.0` bytes in published artifacts:** Neither `@charter-worlds/boss-fight` npm tarballs, `dist/boss-fight.html`, nor the static `site/dist/` GitHub Pages output bundle `sharp`, `libvips`, or `lightningcss` binaries.

---

## Private Site Workspace (`site/package-lock.json`)

The `site/` workspace (`"private": true`) builds the Astro landing page and Starlight handbook for GitHub Pages and is **not** included in the published `@charter-worlds/boss-fight` npm tarball. Its lockfile contains `449` non-root package entries, including `14` packages carrying `LGPL-3.0-or-later` (via `astro@7.5.5` -> optional `sharp@0.35.6`) and `12` packages carrying `MPL-2.0` (via `@tailwindcss/node@4.3.5` and `vite@8.4.6` -> `lightningcss@1.33.0`).

### `sharp` & `libvips` (`LGPL-3.0-or-later`) Redistributor Notice

- [`sharp`](https://github.com/lovell/sharp) (`0.35.6`, `Apache-2.0`) is an optional dependency of `astro@7.5.5` for build-time image processing. By default it installs platform-specific prebuilt native binaries (`@img/sharp-libvips-*@1.3.5`, `LGPL-3.0-or-later`) containing dynamically linked **libvips** (`LGPL-3.0-or-later`) and its image codec libraries.
- Four optional platform `sharp` packages in `site/package-lock.json` carry compound `LGPL-3.0-or-later` SPDX expressions because they bundle `libvips` binaries directly.
- If you redistribute a bundled build environment, container image, or standalone archive that includes `node_modules/` from `site/` with `sharp` and `libvips`, follow the **`LGPL-3.0-or-later`** obligations documented by the upstream `sharp` project (preserving dynamic relinking ability and upstream copyright/license notices for `libvips`; see <https://sharp.pixelplumbing.com/install/>).

| Package | Version | License | Scope |
|---|---|---|---|
| `@img/sharp-libvips-darwin-arm64` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-libvips-darwin-x64` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-libvips-linux-arm` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-libvips-linux-arm64` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-libvips-linux-ppc64` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-libvips-linux-riscv64` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-libvips-linux-s390x` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-libvips-linux-x64` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-libvips-linuxmusl-arm64` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-libvips-linuxmusl-x64` | `1.3.5` | `LGPL-3.0-or-later` | optional |
| `@img/sharp-wasm32` | `0.35.6` | `Apache-2.0 AND LGPL-3.0-or-later AND MIT` | optional |
| `@img/sharp-win32-arm64` | `0.35.6` | `Apache-2.0 AND LGPL-3.0-or-later` | optional |
| `@img/sharp-win32-ia32` | `0.35.6` | `Apache-2.0 AND LGPL-3.0-or-later` | optional |
| `@img/sharp-win32-x64` | `0.35.6` | `Apache-2.0 AND LGPL-3.0-or-later` | optional |

### `lightningcss` (`MPL-2.0`) Notice

- [`lightningcss`](https://github.com/parcel-bundler/lightningcss) (`1.33.0`, `MPL-2.0`) is pulled in at site build time by `@tailwindcss/node@4.3.5` and `vite@8.4.6`.
- Under **MPL-2.0**, unmodified distribution in binary or dependency form requires preserving the license notice and indicating where source code is available (<https://github.com/parcel-bundler/lightningcss>); any modifications to MPL-2.0-covered files must remain available under MPL-2.0.

| Package | Version | License | Scope |
|---|---|---|---|
| `lightningcss` | `1.33.0` | `MPL-2.0` | transitive (non-optional) |
| `lightningcss-android-arm64` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-darwin-arm64` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-darwin-x64` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-freebsd-x64` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-linux-arm-gnueabihf` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-linux-arm64-gnu` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-linux-arm64-musl` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-linux-x64-gnu` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-linux-x64-musl` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-win32-arm64-msvc` | `1.33.0` | `MPL-2.0` | optional |
| `lightningcss-win32-x64-msvc` | `1.33.0` | `MPL-2.0` | optional |

### Other Permissive License Categories in `site/package-lock.json`

| SPDX License | Entry Count |
|---|---|
| `MIT` | 374 |
| `Apache-2.0` | 17 |
| `BSD-2-Clause` | 12 |
| `ISC` | 8 |
| `BlueOak-1.0.0` | 5 |
| `BSD-3-Clause` | 3 |
| `0BSD` | 2 |
| `CC0-1.0` | 2 |
