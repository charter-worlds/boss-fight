import { test } from 'node:test'
import assert from 'node:assert/strict'
import { match, settings, ground, ship, replay, survey } from '../src/index.js'

test('a failed policy cannot leave a half-committed turn', () => {
  const m = match(ship, {}, s => s.turn === 1 ? 'burn' : 'invalid')
  const before = m.record()
  assert.throws(() => m.commit('coast'), { code:'REPLY' })
  assert.deepEqual(m.record(), before)
  assert.equal(m.state.turn, 1)
})
test('previews and returned snapshots cannot mutate the live position', () => {
  const m = match(ground)
  const snapshot = structuredClone(m.state)
  const option = m.options()[0]
  option.outcomes[0].state.guardHp = -40
  assert.deepEqual(m.state, snapshot)
  assert.throws(() => { m.state.config.clock = 100 }, TypeError)
  const step = m.commit('shield')
  assert.equal(step.state.guardHp, 2)
  assert.throws(() => step.events.pop(), TypeError)
  m.record().steps.pop()
  assert.equal(m.record().steps.length, 1)
})
test('replay validates state, reply, text, shape and record format', () => {
  const m = match(ship, {}, () => 'jink')
  m.commit('fire')
  const good = structuredClone(m.record())
  assert.deepEqual(replay(good).state, m.state)
  const reversed = Object.fromEntries(Object.entries(good).reverse())
  assert.deepEqual(replay(reversed).record(), good)
  for (const mutate of [
    r => { r.steps[0].state.fuel++ },
    r => { r.steps[0].reply = 'coast' },
    r => { r.steps[0].events[0] = 'different' },
    r => { r.extra = 1 },
    r => { r.steps[0].state = null },
    r => { r.steps[0].events = {} },
    r => { r.steps[0].events.length += 1 }
  ]) {
    const copy = structuredClone(good)
    mutate(copy)
    assert.throws(() => replay(copy), {code:'DRIFT'})
  }
  assert.throws(() => replay({ ...good, format:'boss-fight/2' }), {code:'RECORD'})
  assert.throws(() => replay({ ...good, steps:Array(257) }), {code:'RECORD'})
  assert.throws(() => replay({ ...good, steps:[null] }), {code:'REPLY'})
  assert.throws(() => replay(null), {code:'LANE'})
})
test('only declared bounded integer inputs can change a scenario', () => {
  for (const input of [null, [], { gap:0 }, { gap:'1' }, { gap:2.2 }, { hull:7 },
    { turn:3 }, { toString:1 }, JSON.parse('{"__proto__":5}')]) {
    assert.throws(() => ship.start(input), {code:'CONFIG'})
  }
  assert.deepEqual(settings({a:2},{a:[3,1,3]}),{a:2})
  assert.equal(ground.start().config.clock, 7)
})
test('limits, bad responses and deadlocks fail loudly', () => {
  assert.throws(() => survey(ground, {}, ground.choose, 1), {code:'LIMIT'})
  assert.throws(() => survey(ship, {}, () => 'no'), {code:'REPLY'})
  assert.throws(() => survey({...ground, orders: () => []}), {code:'DEADLOCK'})
})
test('survey freezes state and config so mutations cannot leak across branches', () => {
  assert.throws(() => survey(ground, {}, s => {
    s.engineerHp = 0
    return ground.choose(s)
  }), TypeError)
  assert.throws(() => survey(ground, {}, s => {
    s.config.clock = 99
    return ground.choose(s)
  }), TypeError)
  const mutatingLane = {
    ...ground,
    resolve(s, id, reply) {
      const out = ground.resolve(s, id, reply)
      if (s.turn === 2) s.guardHp = 0
      return out
    }
  }
  assert.throws(() => survey(mutatingLane), TypeError)
})
