import { settings } from '../core/index.js'

const variants = [
  { name: 'Slate yard', config: {} },
  { name: 'Moved cover', config: { shelter: 1 } }
]
const names = { guard: 'Pike', engineer: 'Ellis' }
const target = s => ['engineer', 'guard', 'engineer', 'reload', 'guard', 'engineer'][(s.turn - 1) % 6]
const limit = s => s.open ? 5 : 2
const paired = s => s.guard === s.engineer && s.plate > 0 && s.guard < limit(s)
const canShoot = s => s.guard >= 2 && s.guard < 5 && s.ammo > 0

const ranges = {
    shelter: [2, 1, 4], plate: [1, 0, 3], rounds: [2, 0, 4], clock: [7, 4, 8]
}
function start(input = {}) {
  const config = settings(input, ranges)
  return { config, turn: 1, guard: 0, engineer: 0, plate: config.plate, ammo: config.rounds,
    guardHp: 2, engineerHp: 2, gun: 2, open: false, result: null }
}

function orders(s) {
  if (s.result) return []
  const list = []
  function add(id, label, cost) { list.push({ id, label, cost }) }
  if (paired(s)) add('shield', 'Shield crossing', 'Both +1 · plate absorbs one hit')
  for (const role of ['engineer', 'guard']) {
    const end = Math.min(limit(s), s[role] + 2)
    if (end > s[role]) add(role, 'Run · ' + names[role], 'Solo to ' + end + ' · no shield')
  }
  if (!s.open && s.engineer === 2) add('lift', 'Lift the gate', 'Ellis works the winch')
  if (canShoot(s) && s.gun) add('fire', 'Return fire', '1 round · interrupt this shot')
  if (canShoot(s) && !s.open) add('breach', 'Shoot the latch', '1 round · gate opens under fire')
  return list
}

function replies(s) {
  if (s.result) return []
  return [s.gun ? target(s) : 'disabled']
}

function resolve(s, id, reply) {
  const next = { ...s, turn: s.turn + 1 }
  const events = []
  if (id === 'shield') {
    next.guard++
    next.engineer++
    events.push('Pike escorts Ellis to ' + next.guard + '.')
  } else if (id === 'lift' || id === 'breach') {
    next.open = true
    if (id === 'breach') next.ammo--
    events.push(id === 'lift' ? 'Ellis raises the gate.' : 'Pike shoots through the latch.')
  } else if (id === 'fire') {
    next.ammo--
    next.gun--
    events.push(next.gun ? 'Pike pins the gunner.' : 'Pike breaks the gun mount.')
  } else {
    next[id] = Math.min(limit(s), s[id] + 2)
    events.push(names[id] + ' runs to ' + next[id] + '.')
  }

  if (id !== 'fire' && names[reply]) {
    const place = next[reply]
    if (place === 5 || (reply === 'engineer' ? place === s.config.shelter : place === 3)) {
      events.push(names[reply] + ' is behind cover.')
    } else if (id === 'shield') {
      next.plate--
      events.push('The shield loses a plate.')
    } else {
      next[reply + 'Hp']--
      events.push(names[reply] + ' takes a hit.')
    }
  } else if (reply === 'reload') events.push('The gunner reloads.')

  if (!next.guardHp || !next.engineerHp) next.result = 'fallen'
  else if (next.guard === 5 && next.engineer === 5) next.result = 'rescued'
  else if (s.turn >= s.config.clock) next.result = 'flooded'
  return { state: next, events }
}

export const ground = {
  id: 'ground', variants, ranges, start, orders, replies, choose: s => replies(s)[0], resolve,
  score: s => (s.result === 'rescued' ? 100 : 0) + 10 * (s.guardHp + s.engineerHp)
    + s.plate + s.ammo + (s.gun === 0 ? 3 : 0)
}
