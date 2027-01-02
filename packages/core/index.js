/** A lane supplies pure functions over plain JSON values. */
export class Fault extends Error {
  constructor(code, message, hint = 'Inspect the available orders and try again.') {
    super(message)
    this.code = code
    this.hint = hint
  }
}

export function check(ok, code, message, hint) {
  if (!ok) throw new Fault(code, message, hint)
}

export function settings(input, ranges) {
  const hint = 'Check the scenario keys and integer limits in the handbook.'
  check(input && Object.getPrototypeOf(input) === Object.prototype &&
    Object.keys(input).every(k => Object.hasOwn(ranges, k)), 'CONFIG', 'Invalid scenario.', hint)
  const result = {}
  for (const [key, [base, low, high]] of Object.entries(ranges)) {
    const value = Object.hasOwn(input, key) ? input[key] : base
    check(Number.isInteger(value) && value >= low && value <= high,
      'CONFIG', 'Expected ' + key + ' between ' + low + ' and ' + high + '.', hint)
    result[key] = value
  }
  return result
}

export function freeze(value) {
  if (value && typeof value === 'object') {
    for (const child of Object.values(value)) freeze(child)
    Object.freeze(value)
  }
  return value
}

export function match(lane, config = {}, choose = lane.choose) {
  const initial = freeze(structuredClone(lane.start(config)))
  let state = initial
  const steps = []
  let reply
  function plan(snapshot) {
    if (snapshot.result) return null
    const selected = choose(snapshot)
    check(lane.replies(snapshot).includes(selected), 'REPLY', 'Illegal opposing order.')
    return selected
  }
  reply = plan(state)
  return {
    get state() { return state },
    options() {
      return lane.orders(state).map(order => ({
        ...order,
        outcomes: lane.replies(state).map(response => ({
          reply: response, ...lane.resolve(state, order.id, response)
        }))
      }))
    },
    commit(id) {
      check(!state.result, 'FINISHED', 'This encounter has ended.', 'Start a new encounter.')
      check(lane.orders(state).some(order => order.id === id), 'ORDER', 'Illegal order.')
      const step = freeze({ id, reply, ...lane.resolve(state, id, reply) })
      const next = plan(step.state)
      steps.push(step)
      state = step.state
      reply = next
      return step
    },
    record() {
      return { format: 'boss-fight/1', lane: lane.id, config: initial.config, steps: [...steps] }
    }
  }
}

// Key order is irrelevant to JSON objects. Array order is significant.
function equal(a, b) {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' ||
      Array.isArray(a) !== Array.isArray(b)) return false
  if (Array.isArray(a) && a.length !== b.length) return false
  return Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every(k => Object.hasOwn(b, k) && equal(a[k], b[k]))
}

export function restore(lane, record) {
  const hint = 'Use the original JSON with its matching rules version.'
  check(record?.format === 'boss-fight/1' && lane && record.lane === lane.id &&
    Array.isArray(record.steps) && record.steps.length <= 256,
    'RECORD', 'Unrecognized encounter record.', hint)
  // Reapply the actual replies, including those supplied by a different captain.
  let cursor = 0
  const run = match(lane, record.config, s => cursor < record.steps.length
    ? record.steps[cursor++]?.reply : lane.choose(s))
  for (const step of record.steps) {
    check(equal(run.commit(step?.id), step), 'DRIFT', 'Recorded turn diverged.', hint)
  }
  check(equal(run.record(), record), 'DRIFT', 'Record shape diverged.', hint)
  return run
}
