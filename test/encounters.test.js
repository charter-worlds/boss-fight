import { test } from 'node:test'
import assert from 'node:assert/strict'
import { match, replay, ground, ship, survey } from '../src/index.js'

test('a shield cannot reach a separated engineer', () => {
  const m = match(ground)
  m.commit('guard')
  assert.ok(!m.options().some(o => o.id === 'shield'))
  assert.throws(() => m.commit('shield'), { code:'ORDER' })
})
test('plotting cannot change the opposing order or leak it into a preview', () => {
  const a = match(ship, {}, () => 'fire')
  const b = match(ship, {}, () => 'burn')
  assert.deepEqual(a.options(), b.options())
  for (const order of a.options()) {
    const run = match(ship)
    assert.equal(run.commit(order.id).reply, ship.choose(ship.start({})))
  }
})
test('each published position admits a complete rescue', () => {
  for (const lane of [ground, ship]) for (const variant of lane.variants) {
    const result = survey(lane, variant.config)
    assert.ok(result.wins > 0)
    const game = match(lane, variant.config)
    for (const id of result.line) game.commit(id)
    assert.equal(game.state.result, 'rescued')
    assert.deepEqual(replay(game.record()).state, game.state)
  }
})
