import { restore, check } from '../packages/core/index.js'
import { ground } from '../packages/ground/index.js'
import { ship } from '../packages/ship/index.js'
export { Fault, match, restore, settings } from '../packages/core/index.js'
export { survey } from '../packages/bench/index.js'
export { ground, ship }
export function rules(name) {
  check(name === 'ground' || name === 'ship', 'LANE', 'Unknown lane.', 'Choose ground or ship.')
  return name === 'ground' ? ground : ship
}
export function replay(record) { return restore(rules(record?.lane), record) }
