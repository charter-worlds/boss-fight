import { test } from 'node:test'
import assert from 'node:assert/strict'
import { match, ship, ground, survey, replay } from '../src/index.js'

function line(lane, config, ids, opponent) {
  const m = match(lane, config, opponent)
  for (const id of ids.split(' ')) m.commit(id)
  return m
}

test('changing just the shelter or gap reverses the top opening', () => {
  for (const [lane, expected] of [[ground,['engineer','shield']], [ship,['burn','fire']]]) {
    const reports = lane.variants.map(v => survey(lane, v.config))
    assert.deepEqual(reports.map(r => r.line[0]), expected)
    for (const report of reports) {
      assert.equal(Object.values(report.counts).reduce((a,b)=>a+b),report.paths)
      assert.ok(report.wins > 0 && report.paths > report.wins)
      assert.equal(report.openings.filter(row => row.score === report.score).length,1)
      assert.ok(report.shortest < report.longest)
    }
  }
})

test('the same close pursuit can favor delivery or a sound hull', () => {
  const contract = survey(ship,{gap:2})
  const keeper = survey({...ship,score:ship.preserve},{gap:2})
  const delivered = line(ship,{gap:2},contract.line.join(' ')).state
  const escaped = line(ship,{gap:2},keeper.line.join(' ')).state
  assert.equal(delivered.result,'rescued')
  assert.equal(escaped.result,'escaped')
  assert.ok(escaped.hull > delivered.hull)
  assert.deepEqual(contract.counts,keeper.counts)
})

test('a plate wears on intercept only, cover follows the destination', () => {
  const a = line(ground, {}, 'shield')
  const b = line(ground, {shelter:1}, 'shield')
  assert.equal(a.state.plate,0)
  assert.equal(b.state.plate,1)
  assert.equal(a.state.engineerHp,2)
  assert.throws(() => a.commit('shield'), {code:'ORDER'})
  b.commit('shield')
  assert.equal(b.state.plate,0)
  assert.equal(b.state.guardHp,2)
  assert.equal(line(ground,{},'guard').state.engineerHp,1)
})

test('two ways through the gate retain distinct costs', () => {
  const a = line(ground, {}, 'engineer guard')
  assert.throws(() => a.commit('engineer'), {code:'ORDER'})
  const b = replay(a.record())
  assert.ok(a.commit('lift').state.open && b.commit('breach').state.open)
  assert.equal(a.state.ammo, b.state.ammo+1)
  const c = line(ground, {clock:8}, 'guard fire fire')
  assert.equal(c.state.gun,0)
  assert.deepEqual(ground.replies(c.state),['disabled'])
  assert.equal(c.state.guardHp,2)
  assert.throws(() => c.commit('fire'), {code:'ORDER'})
})
test('arrival alone does not stop the flood clock', () => {
  const m = line(ground, { clock:4 }, 'engineer lift engineer engineer')
  assert.equal(m.state.engineer,5)
  assert.equal(m.state.result,'flooded')
  assert.deepEqual(m.options(),[])
  assert.deepEqual(ground.replies(m.state),[])
  assert.throws(() => m.commit('guard'), {code:'FINISHED'})
})

test('simultaneous final volleys destroy both ships', () => {
  const m = line(ship,{ hull:2, gap:2 },'fire fire', () => 'fire')
  assert.equal(m.state.result,'mutual')
  assert.equal(m.state.hull,0)
  assert.equal(m.state.cutter,0)
  assert.equal(m.state.ammo,0)
  assert.deepEqual(ship.replies(m.state),[])
  assert.deepEqual(replay(m.record()).record(),m.record())
})
test('dodge spends fuel, ammunition belongs to the shooter and drift persists', () => {
  const a = line(ship, { gap:3 }, 'jink', () => 'fire')
  assert.equal(a.state.hull,3)
  assert.equal(a.state.shells,2)
  assert.equal(a.state.speed,1)
  assert.equal(a.state.fuel,2)
  const b = line(ship, { gap:2 }, 'fire', () => 'jink')
  assert.equal(b.state.reserve,1)
  assert.equal(b.state.cutter,2)
  assert.equal(b.state.ammo,1)
  const c = line(ship, {}, 'burn coast', () => 'coast')
  assert.equal(c.state.distance,4)
  assert.equal(c.state.speed,3)
  assert.throws(() => c.commit('burn'),{code:'ORDER'})
  assert.equal(line(ship,{gap:2},'cut burn coast').state.result,'escaped')
  assert.equal(line(ship,{gap:1},'jink').state.result,'boarded')
  assert.equal(line(ship,{gap:3,hull:1},'coast').state.result,'sunk')
  assert.equal(line(ship,{distance:16,clock:3},'burn coast coast').state.result,'stranded')
})

test('all legal previews match a commitment across four full trees', () => {
  for (const lane of [ground, ship]) for (const {config} of lane.variants) {
    const visit = path => {
      const m = match(lane, config)
      for (const id of path) m.commit(id)
      const s = m.state
      const options = m.options()
      if (s.result) return assert.deepEqual(options, [])
      assert.ok(options.length)
      for (const option of options) {
        const reply = lane.choose(s)
        const outcome = option.outcomes.find(o => o.reply === reply)
        const copy = replay(m.record())
        const step = copy.commit(option.id)
        assert.deepEqual(step, { id: option.id, ...outcome })
        for (const result of option.outcomes) {
          for (const key of ['fuel','reserve','ammo','shells','plate','hull','engineerHp','guardHp']) {
            if (key in result.state) assert.ok(result.state[key] >= 0)
          }
        }
        visit([...path, option.id])
      }
    }
    visit([])
  }
})
