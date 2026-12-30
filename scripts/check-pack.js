import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, existsSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

const { version } = JSON.parse(readFileSync('package.json'))
const npm = process.env.npm_execpath || join(dirname(process.execPath),
  process.platform === 'win32' ? 'node_modules' : '../lib/node_modules', 'npm/bin/npm-cli.js')
const call = (args, cwd) => execFileSync(process.execPath, args, { encoding:'utf8', cwd, timeout:60000 })
call([npm,'pack','--silent'])
const archive = resolve('boss-fight-'+version+'.tgz')
const dir = mkdtempSync(join(process.cwd(), 'out-pack-'))
call([npm, 'install', '--prefix', dir, '--ignore-scripts','--offline','--no-fund','--no-audit',archive],dir)
const root = join(dir,'node_modules','boss-fight')
const bin = join(root,'src','cli.js')
assert.equal(call([bin,'--version'],dir).trim(),version)
const data = call([bin,'play','ground','engineer'],dir)
const { replay } = await import(pathToFileURL(join(root,'src','index.js')))
assert.equal(replay(JSON.parse(data)).state.engineer,2)
for (const file of ['README.md','LICENSE','dist/boss-fight.html','docs/design.md']) {
  assert.ok(existsSync(join(root,file)), file)
}
console.log('Installed offline and ran packaged CLI and JS API for',version)
