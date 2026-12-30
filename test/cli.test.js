import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'

function run(args, input = '') {
  const r = spawnSync(process.execPath, ['src/cli.js', ...args], { input, encoding:'utf8', timeout:8000 })
  assert.ifError(r.error)
  return r
}
test('CLI emits verifiable records and opening reports', () => {
  assert.match(run([]).stdout, /boss-fight play/)
  assert.equal(run(['--version']).stdout.trim(), '1.0.0')
  const r = run(['play','ground','engineer','guard','lift'])
  assert.equal(r.status,0)
  assert.equal(JSON.parse(run(['replay'], r.stdout).stdout).state.open, true)
  const report = run(['analyze','ship','--config','{"gap":2}'])
  assert.equal(JSON.parse(report.stdout).line[0], 'fire')
})
test('CLI failures emit one structured diagnostic and no partial output', () => {
  for (const args of [['play','ship','fire','invalid-private-value'], ['play','other'], ['bad'],
    ['analyze','ground','x'], ['replay'], ['play','ground','--config','null']]) {
    const r = run(args, '{bad')
    assert.equal(r.status,1)
    assert.equal(r.stdout,'')
    assert.doesNotMatch(r.stderr, /invalid-private-value|Error:|at file:/)
    const {code,message,hint} = JSON.parse(r.stderr)
    assert.ok(code && message && hint)
  }
  assert.equal(run(['replay'],' '.repeat(65537)).status,1)
})
