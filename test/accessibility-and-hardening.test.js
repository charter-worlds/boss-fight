import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

function luminance(hex) {
  const clean = hex.replace('#', '')
  const channels = [0, 2, 4].map(i => {
    const v = parseInt(clean.slice(i, i + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

function contrastRatio(a, b) {
  const la = luminance(a)
  const lb = luminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

test('landing page keeps mobile visual order aligned with DOM focus order', () => {
  const index = readFileSync('site/src/pages/index.astro', 'utf8')
  const mobileBlock = index.slice(index.indexOf('@media(max-width:680px)'))
  assert.doesNotMatch(mobileBlock, /\border\s*:\s*\d/)
  assert.doesNotMatch(mobileBlock, /display\s*:\s*contents/)
})

test('browser lab provides skip-to-main link, offline CSP, and semantic analysis table', () => {
  const html = readFileSync('lab/index.html', 'utf8')
  const css = readFileSync('lab/style.css', 'utf8')
  const app = readFileSync('lab/app.js', 'utf8')
  const skipIdx = html.indexOf('<a class="skip-link" href="#main">Skip to main content</a>')
  const headerIdx = html.indexOf('<header>')
  assert.ok(skipIdx > 0 && skipIdx < headerIdx)
  assert.match(html, /<main id="main" tabindex="-1">/)
  assert.match(html, /http-equiv="Content-Security-Policy"[^>]+default-src 'none'/)
  assert.match(css, /\.skip-link\s*\{/)
  assert.match(css, /\.skip-link:focus/)
  assert.match(app, /<table><caption>[^<]+<\/caption><thead><tr><th scope="col">Opening<\/th>/)
  assert.match(app, /<\/thead><tbody>/)
  assert.match(app, /<\/tbody><\/table>/)
})

test('control border tokens meet WCAG 2.2 SC 1.4.11 (>= 3.0:1) contrast', () => {
  const labCss = readFileSync('lab/style.css', 'utf8')
  const edge = /--edge:(#[0-9a-f]{6})/i.exec(labCss)?.[1]
  const btnBorder = /button\{[^}]*border:1px solid (#[0-9a-f]{6})/i.exec(labCss)?.[1]
  const navActiveBorder = /nav button\[aria-pressed=true\]\{[^}]*border-color:(#[0-9a-f]{6})/i.exec(labCss)?.[1]
  const inputBorder = /input\[type=number\]\{[^}]*border:1px solid (#[0-9a-f]{6})/i.exec(labCss)?.[1]
  assert.ok(edge && btnBorder && navActiveBorder && inputBorder)
  assert.ok(contrastRatio(edge, '#0c181e') >= 3.0)
  assert.ok(contrastRatio(edge, '#12232b') >= 3.0)
  assert.ok(contrastRatio(edge, '#08141a') >= 3.0)
  assert.ok(contrastRatio(btnBorder, '#172830') >= 3.0)
  assert.ok(contrastRatio(navActiveBorder, '#253a42') >= 3.0)
  assert.ok(contrastRatio(inputBorder, '#192e37') >= 3.0)

  const indexAstro = readFileSync('site/src/pages/index.astro', 'utf8')
  const projBorder = /\.projection\{[^}]*0 0 0 1px (#[0-9a-f]{6})/i.exec(indexAstro)?.[1]
  const chapBorder = /#chapters button\{[^}]*border-top:2px solid (#[0-9a-f]{6})/i.exec(indexAstro)?.[1]
  assert.ok(projBorder && chapBorder)
  assert.ok(contrastRatio(projBorder, '#081117') >= 3.0)
  assert.ok(contrastRatio(chapBorder, '#081117') >= 3.0)

  const globalCss = readFileSync('site/src/styles/global.css', 'utf8')
  const siteEdge = /--color-edge:\s*(#[0-9a-f]{6})/i.exec(globalCss)?.[1]
  assert.ok(siteEdge && contrastRatio(siteEdge, '#081117') >= 3.0)

  const starlightCss = readFileSync('site/src/styles/starlight-custom.css', 'utf8')
  const slBorder = /site-search button\[data-open-modal\][^}]*border-color:\s*(#[0-9a-f]{6})/i.exec(starlightCss)?.[1]
  assert.ok(slBorder)
  assert.ok(contrastRatio(slBorder, '#09090b') >= 3.0)
  assert.ok(contrastRatio(slBorder, '#ffffff') >= 3.0)
})

test('offline HTML checks, sub-package licenses, and tarball hygiene are enforced', () => {
  const checkMjs = readFileSync('site/scripts/check.mjs', 'utf8')
  assert.match(checkMjs, /'quay'/)
  const measureMjs = readFileSync('site/scripts/measure.mjs', 'utf8')
  assert.match(measureMjs, /http-equiv="Content-Security-Policy"[^>]+default-src 'none'/)
  const rootPkg = JSON.parse(readFileSync('package.json', 'utf8'))
  assert.ok(!rootPkg.files.includes('scripts/build.js'))
  for (const name of ['bench', 'core', 'ground', 'ship']) {
    const pkg = JSON.parse(readFileSync(`packages/${name}/package.json`, 'utf8'))
    assert.equal(pkg.license, 'MIT')
  }
})

test('CI and security workflows enforce least privilege, concurrency, and SHA pinning', () => {
  assert.ok(existsSync('.github/dependabot.yml'))
  for (const wf of ['ci.yml', 'pages.yml', 'codeql.yml', 'dependency-review.yml', 'scorecard.yml']) {
    const body = readFileSync(`.github/workflows/${wf}`, 'utf8')
    assert.match(body, /^permissions:\s*\{\}/m, `${wf} must declare top-level permissions: {}`)
    assert.match(body, /^concurrency:/m, `${wf} must declare concurrency`)
    for (const [, ref] of body.matchAll(/uses:\s*([^\s#]+)/g)) {
      assert.match(ref, /@[0-9a-f]{40}$/, `${wf} action ${ref} must be SHA-pinned`)
    }
  }
  const ci = readFileSync('.github/workflows/ci.yml', 'utf8')
  assert.match(ci, /macos-latest/)
  assert.match(ci, /npm_config_ignore_scripts:\s*'true'/)
  assert.ok(ci.indexOf('Record the reviewed npm archive') < ci.indexOf('shipcheck:'))
})

test('THIRD_PARTY_NOTICES.md stays in parity with root and site lockfiles', () => {
  assert.ok(existsSync('THIRD_PARTY_NOTICES.md'))
  const notices = readFileSync('THIRD_PARTY_NOTICES.md', 'utf8')
  const lines = notices.split(/\r?\n/)
  const rootPkg = JSON.parse(readFileSync('package.json', 'utf8'))
  assert.equal(rootPkg.dependencies, undefined)
  assert.ok(rootPkg.files.includes('THIRD_PARTY_NOTICES.md'))
  const checkPack = readFileSync('scripts/check-pack.js', 'utf8')
  assert.ok(checkPack.includes("'THIRD_PARTY_NOTICES.md'"))

  const copyleft = /\b(LGPL|MPL|GPL|AGPL|CDDL|EPL|SSPL)\b/i
  let documented = 0
  for (const lockPath of ['package-lock.json', 'site/package-lock.json']) {
    const lock = JSON.parse(readFileSync(lockPath, 'utf8'))
    for (const [pkgPath, entry] of Object.entries(lock.packages || {})) {
      if (!pkgPath || !entry.license || !copyleft.test(entry.license)) continue
      const marker = 'node_modules/'
      const idx = pkgPath.lastIndexOf(marker)
      const pkgName = idx === -1 ? pkgPath : pkgPath.slice(idx + marker.length)
      assert.ok(
        lines.some(line =>
          line.includes(`\`${pkgName}\``) &&
          line.includes(`\`${entry.version}\``) &&
          line.includes(`\`${entry.license}\``)
        ),
        `THIRD_PARTY_NOTICES.md must document ${pkgName}@${entry.version} (${entry.license}) from ${lockPath}`
      )
      documented += 1
    }
  }
  assert.equal(documented, 26)
})
