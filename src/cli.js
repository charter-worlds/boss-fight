#!/usr/bin/env node
import { readFileSync, readSync } from 'node:fs'
import { match, replay, rules, survey, Fault } from './index.js'

const help = `boss-fight — deterministic tactics bench

  boss-fight play <ground|ship> [orders...] [--config JSON]
  boss-fight analyze <ground|ship> [--config JSON]
  boss-fight replay                  Read a record from standard input
  boss-fight --help | --version

Play emits a JSON record. Replay verifies it and prints state and legal
previews. Analyze enumerates all continuations against the default opponent.
Example: boss-fight play ground engineer guard lift | boss-fight replay
Exit 0 success, 1 invalid input, 2 runtime failure. Diagnostics use stderr.`

function parse(json) {
  try {
    if (Buffer.byteLength(json) <= 65536) return JSON.parse(json)
  } catch { /* Report a fixed diagnostic without echoing user input. */ }
  throw new Fault('JSON', 'Expected valid JSON up to 64 KiB.', 'Check the input and size.')
}

function stdin() {
  const bytes = Buffer.alloc(65537)
  let used = 0
  while (used < bytes.length) {
    const size = readSync(0, bytes, used, bytes.length - used, null)
    if (!size) break
    used += size
  }
  return parse(bytes.subarray(0, used).toString('utf8'))
}

function main(args) {
  const [task, name, ...orders] = args
  if (!args.length || task === '--help') return help
  if (task === '--version') return JSON.parse(readFileSync(new URL('../package.json', import.meta.url))).version
  if (task === 'replay' && args.length === 1) {
    const m = replay(stdin())
    return { state: m.state, options: m.options() }
  }
  if (task !== 'play' && task !== 'analyze') throw new Fault('USAGE', 'Unknown command.', 'Run boss-fight --help.')
  const lane = rules(name)
  const config = orders.at(-2) === '--config' ? parse(orders.splice(-2)[1]) : {}
  if (task === 'analyze') {
    if (orders.length) throw new Fault('USAGE', 'Unexpected argument.', 'Pass a lane and optional --config.')
    return survey(lane, config)
  }
  const m = match(lane, config)
  for (const id of orders) m.commit(id)
  return m.record()
}

try {
  const result = main(process.argv.slice(2))
  console.log(typeof result === 'string' ? result : JSON.stringify(result, null, 2))
} catch (err) {
  const input = err instanceof Fault
  const { code, message, hint } = input ? err :
    new Fault('RUNTIME', 'Command failed.', 'Check installation and input stream.')
  console.error(JSON.stringify({ code, message, hint }))
  process.exitCode = input ? 1 : 2
}
