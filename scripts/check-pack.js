import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, existsSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

const { name, version } = JSON.parse(readFileSync('package.json'))
assert.equal(name, '@charter-worlds/boss-fight')
const npm = process.env.npm_execpath || join(dirname(process.execPath),
  process.platform === 'win32' ? 'node_modules' : '../lib/node_modules', 'npm/bin/npm-cli.js')
const call = (args, cwd) => execFileSync(process.execPath, args, { encoding:'utf8', cwd, timeout:60000 })
const [packed] = JSON.parse(call([npm,'pack','--json']))
assert.equal(packed.id, name+'@'+version)
assert.ok(packed.files.every(f => !/\.(mp4|webp)$/i.test(f.path)), 'Keep the film and poster on the website')
assert.ok(packed.files.every(f => f.path !== 'scripts/build.js'), 'Do not ship build scripts that import devDependencies')
assert.ok(packed.files.some(f => f.path === 'site/src/content/docs/handbook/quay.md'))
assert.equal(packed.filename, 'charter-worlds-boss-fight-'+version+'.tgz')
const archive = resolve(packed.filename)
const dir = mkdtempSync(join(process.cwd(), 'out-pack-'))
call([npm, 'install', '--prefix', dir, '--ignore-scripts','--offline','--no-fund','--no-audit',archive],dir)
const root = join(dir,'node_modules',name)
assert.equal(JSON.parse(readFileSync(join(root,'package.json'))).name, name)
const bin = join(root,'src','cli.js')
assert.equal(call([bin,'--version'],dir).trim(),version)
const data = call([bin,'play','ground','engineer'],dir)
const { replay } = await import(pathToFileURL(join(root,'src','index.js')))
assert.equal(replay(JSON.parse(data)).state.engineer,2)
for (const file of ['README.md','LICENSE','THIRD_PARTY_NOTICES.md','dist/boss-fight.html','docs/design.md','docs/mark.png']) {
  assert.ok(existsSync(join(root,file)), file)
}
const page = readFileSync(join(root, 'dist/boss-fight.html'), 'utf8')
assert.ok(!page.includes('<!--BRAND-->') && page.includes('viewBox="0 0 64 64"'))
assert.ok(page.includes('http-equiv="Content-Security-Policy"'))
assert.ok(page.includes('href="#main">Skip to main content</a>'))
assert.ok(readFileSync(join(root,'README.md'),'utf8').includes('https://raw.githubusercontent.com/mcp-tool-shop-org/brand/main/logos/boss-fight/readme.png'))
console.log('Installed offline and ran packaged CLI and JS API for',version)
