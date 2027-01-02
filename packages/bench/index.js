import { check, freeze } from '../core/index.js'

// Explore every player line against one fixed, state-only policy.
// Keep the witness, so a high score can always be checked in play.
export function survey(lane, config = {}, choose = lane.choose, budget = 100000) {
  const initial = freeze(structuredClone(lane.start(config)))
  const counts = {}
  let nodes = 0
  function visit(s) {
    check(++nodes <= budget, 'LIMIT', 'Search budget exhausted.', 'Use a shorter clock.')
    if (s.result) {
      counts[s.result] = (counts[s.result] ?? 0) + 1
      return { wins: Number(s.result === 'rescued'), paths: 1, score: lane.score(s), line: [],
        shortest: s.turn - 1, longest: s.turn - 1 }
    }
    const reply = choose(s)
    check(lane.replies(s).includes(reply), 'REPLY', 'Illegal opposing order.')
    const choices = lane.orders(s).map(({ id }) => {
      const next = freeze(structuredClone(lane.resolve(s, id, reply).state))
      const result = visit(next)
      return { ...result, line: [id, ...result.line] }
    })
    check(choices.length, 'DEADLOCK', 'No legal orders in a live position.')
    const best = choices.reduce((a,b) => b.score > a.score ? b : a)
    return {
      line: best.line, score: best.score,
      wins: choices.reduce((n, c) => n + c.wins, 0),
      paths: choices.reduce((n, c) => n + c.paths, 0),
      shortest: Math.min(...choices.map(c => c.shortest)),
      longest: Math.max(...choices.map(c => c.longest)),
      ...(s === initial ? { openings: choices } : {})
    }
  }
  return { ...visit(initial), counts, nodes }
}
