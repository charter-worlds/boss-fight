import { settings } from '../core/index.js'

const variants = [
  { name: 'Long lead', config: {} },
  { name: 'Close pursuit', config: { gap: 2 } }
]
const ranges = {
    gap: [4, 1, 6], fuel: [3, 0, 6], distance: [10, 5, 16], clock: [5, 3, 7],
    rounds: [2, 0, 4], hull: [3, 1, 3]
}
function start(input = {}) {
  const config = settings(input, ranges)
  return { config, turn: 1, gap: config.gap, distance: config.distance, fuel: config.fuel,
    ammo: config.rounds, speed: 2, hull: config.hull, tow: true,
    cutter: 2, pursuit: 2, shells: 3, reserve: 2, result: null }
}

function orders(s) {
  if (s.result) return []
  const list = [{ id: 'coast', label: 'Hold course', cost: 'Keep speed · save fuel' }]
  if (s.fuel && s.speed < (s.tow ? 3 : 4)) {
    list.push({ id: 'burn', label: 'Full burn', cost: '1 fuel · +' + (s.tow ? 1 : 2) + ' speed, max ' + (s.tow ? 3 : 4) })
  }
  if (s.cutter && s.ammo) list.push({ id: 'fire', label: 'Stern gun', cost: '1 round · range 1–3' })
  if (s.cutter && s.fuel) list.push({ id: 'jink', label: 'Break aim', cost: '1 fuel · dodge · lose 1 speed, min 1' })
  if (s.tow) list.push({ id: 'cut', label: 'Cut the tow', cost: 'Lose cargo · +1 speed' })
  return list
}

function replies(s) {
  if (s.result) return []
  if (!s.cutter) return ['adrift']
  const list = ['coast']
  if (s.shells) list.push('fire')
  if (s.reserve && s.pursuit < 3) list.push('burn')
  if (s.reserve) list.push('jink')
  return list
}

function choose(s) {
  if (!s.cutter) return 'adrift'
  const closing = s.gap + s.speed - s.pursuit
  if (closing >= 1 && closing <= 3 && s.shells) return 'fire'
  if (s.reserve && s.pursuit < 3) return 'burn'
  if (s.cutter === 1 && s.reserve && closing <= 3) return 'jink'
  return 'coast'
}

function resolve(s, id, reply) {
  const n = { ...s, turn: s.turn + 1 }
  const events = []
  if (id === 'burn') {
    n.fuel--
    n.speed = Math.min(n.tow ? 3 : 4, n.speed + (n.tow ? 1 : 2))
  } else if (id === 'cut') {
    n.tow = false
    n.speed++
    events.push('Cargo released.')
  } else if (id === 'jink') {
    n.fuel--
    n.speed = Math.max(1, n.speed - 1)
  }

  if (reply === 'burn') { n.reserve--; n.pursuit++ }
  if (reply === 'jink') { n.reserve--; n.pursuit = Math.max(1, n.pursuit - 1) }
  n.distance = Math.max(0, s.distance - n.speed)
  n.gap = s.gap + n.speed - n.pursuit
  events.push('Gate ' + n.distance + ' · gap ' + Math.max(0, n.gap) + '.')
  // Both shots are already in flight. The second shot survives the first hit.
  function shot(side, dodged, field) {
    if (dodged || n.gap < 1 || n.gap > 3) events.push(side + ' misses.')
    else { n[field]--; events.push(side + ' hits.') }
  }
  if (id === 'fire') { n.ammo--; shot('Tug', reply === 'jink', 'cutter') }
  if (reply === 'fire') { n.shells--; shot('Cutter', id === 'jink', 'hull') }
  if (!n.cutter) n.pursuit = 0
  if (!n.hull) n.result = n.cutter ? 'sunk' : 'mutual'
  else if (n.cutter && n.gap <= 0) n.result = 'boarded'
  else if (!n.distance) n.result = n.tow ? 'rescued' : 'escaped'
  else if (s.turn >= s.config.clock) n.result = 'stranded'
  return { state: n, events }
}

export const ship = {
  id: 'ship', variants, ranges, start, orders, replies, choose, resolve,
  preserve: s => (['rescued', 'escaped'].includes(s.result) ? 100 : 0)
    + s.hull * 10 + Number(s.result === 'rescued'),
  score: s => (s.result === 'rescued' ? 200 : s.result === 'escaped' ? 100 : 0)
    + s.hull * 10 + s.fuel + s.ammo + (s.cutter ? 0 : 5)
}
