import { match, rules, replay, survey } from '../src/index.js'
import { board } from './board.js'

const $ = id => document.getElementById(id)
const endings = {
  fallen: 'Crew down', flooded: 'The yard flooded', rescued: 'Brought home',
  escaped: 'Tug safe · cargo lost', boarded: 'Boarded', mutual: 'Both ships lost',
  sunk: 'Tug lost', stranded: 'Gate closed'
}
const gun = { guard:'Pike in sight', engineer:'Ellis in sight', reload:'Reloading', disabled:'Disabled' }
let lane, run, selected, options, setback
function open(name, variant = 0) {
  lane = rules(name)
  setback = lane.variants[variant].config
  run = match(lane, setback)
  render()
}
function select(index) {
  selected = index
  const order = options[index]
  const first = order?.outcomes[0]
  $('map').innerHTML = board(lane.id, run.state, first)
  for (const [i, button] of Array.from($('choices').children).entries()) {
    button.setAttribute('aria-pressed', i === index)
  }
  if (!order) {
    $('forecast').textContent = 'Compare the turn log, save this line or rewind a decision.'
    $('commit').textContent = 'Play again'
    return
  }
  const report = result => result ? ' · ' + endings[result] : ''
  $('forecast').innerHTML = lane.id === 'ground'
    ? '<strong>After this order</strong><br>' + first.events.join(' ') + report(first.state.result)
    : '<strong>Possible cutter replies</strong>' + order.outcomes.map(o =>
      '<div class="reply"><b>' + o.reply + '</b><span>' + o.events.join(' ') + report(o.state.result) + '</span></div>').join('')
  $('commit').textContent = 'Commit · ' + order.label
}
function analyze() {
  if (!$('analysis').parentElement.open) return
  const result = survey(lane, setback)
  const owner = lane.preserve && survey({ ...lane, score: lane.preserve }, setback)
  const ground = lane.id === 'ground'
  $('analysis').innerHTML = '<p>' + (ground
    ? 'The gun tracks Ellis, Pike, Ellis, reloads, then tracks Pike and Ellis. Repeat. Each hit costs one of two health. Pike can fire from 2–4. Two hits disable the gun. A shield works only at equal positions with a plate left.'
    : 'Thrust changes speed before movement. The gap changes by tug speed minus cutter speed. Fire at gap 1–3 after movement. Both volleys land together. A jink dodges a shot. At zero gap the cutter boards before escape. The standard cutter fires in predicted range, otherwise it favors pursuit.') +
    '</p><p>All player lines from the start against the default opponent. Counts include every legal continuation. These counts depend on branching. They cannot estimate player odds.</p>' +
    '<table><caption>Opening move analysis</caption><thead><tr><th scope="col">Opening</th><th scope="col">Rescues</th><th scope="col">Lines</th><th scope="col">Best score</th></tr></thead><tbody>' +
    result.openings.map(o => '<tr><td>'+o.line[0]+'</td><td>'+o.wins+'</td><td>'+o.paths+'</td><td>'+o.score+'</td></tr>').join('') +
    '</tbody></table><p>'+(ground?'100 for both out, 10 per health, 1 per plate or round and 3 for disabling the gun.':'200 for delivery or 100 for escape alone, 10 per hull, 1 per fuel or round and 5 for disabling the cutter.')+
    '</p><p>One highest-scoring line &nbsp; '+result.line.join(' → ')+'</p>' +
    (owner ? '<p><strong>What if the tug comes first?</strong> Give 100 for reaching safety, 10 per remaining hull and one for delivery. With the same opponent, one top line is '+owner.line.join(' → ')+'.</p>' : '')
}
function render() {
  const s = run.state
  const ground = lane.id === 'ground'
  $('fields').innerHTML = Object.entries(lane.ranges).map(([k,[,min,max]]) =>
    '<label>'+k+' ('+min+'–'+max+')<input required type="number" name="'+k+'" min="'+min+'" max="'+max+'" value="'+s.config[k]+'"></label>').join('')
  const steps = run.record().steps
  const variant = lane.variants.find(v => Object.entries(lane.start(v.config).config).every(([k,v]) => s.config[k] === v))
  $('error').textContent = ''
  for (const id of ['ground','ship']) $(id).setAttribute('aria-pressed', lane.id === id)
  $('title').textContent = ground ? 'The lockhouse' : 'The last tow'
  $('goal').textContent = ground ? 'Get Pike and Ellis to 5 before the yard floods.' : 'Reach the gate with the salvage barge before it closes.'
  $('turn').textContent = 'Turn ' + (s.result ? steps.length : s.turn) + ' / ' + s.config.clock
  $('intent').textContent = s.result ? endings[s.result] : ground ? 'Gunner · '+gun[lane.choose(s)] : 'Cutter order sealed'
  $('stats').innerHTML = (ground ? ['Pike '+s.guardHp+'/2 @ '+s.guard, 'Ellis '+s.engineerHp+'/2 @ '+s.engineer,'Plates '+s.plate,'Rounds '+s.ammo, s.open?'Gate open':'Gate shut']
    : ['Hull '+s.hull+' / '+s.cutter,'Gap '+Math.max(0,s.gap),'Gate '+s.distance,'Speed '+s.speed+' / '+s.pursuit,'Fuel '+s.fuel+' / '+s.reserve,'Ammo '+s.ammo+' / '+s.shells, s.tow?'Towing':'Tow cut']).map(t=>'<span>'+t+'</span>').join('')
  const last = steps.at(-1)
  $('last').textContent = last ? 'Last · '+last.id+' / '+last.reply+' — '+last.events.join(' ') : ''
  $('note').textContent = ground
    ? 'Pike carries the shield. Ellis can open the gate at 2. Cover stops a shot after movement. Ellis has cover at '+s.config.shelter+', Pike at 3. Both are safe at 5.'
    : 'Tug / cutter. Speed carries over. Shots land at gaps 1–3 after movement. At zero gap, the cutter boards. The gold mark shows your next position.'
  $('variant').textContent = ground ? 'Move cover to '+(s.config.shelter===2?1:2) : 'Start at gap '+(s.config.gap===4?2:4)
  $('variant').onclick = () => open(lane.id, variant === lane.variants[0] ? 1 : 0)
  if (!variant) $('variant').textContent = 'Standard position'
  $('restart').onclick = () => { run = match(lane, setback); render() }
  $('rewind').disabled = !steps.length
  $('history').innerHTML = steps.length ? steps.map((step,i) =>
    '<li><b>'+(i+1)+' · '+step.id+' / '+step.reply+'</b> '+step.events.join(' ')+'</li>').reverse().join('')
    : '<li>Pick an order to preview it. Only a commitment advances the turn.</li>'
  options = run.options()
  $('pick').textContent = s.result ? endings[s.result] : 'Choose an order'
  $('choices').innerHTML = options.map((order,i) =>
    '<button class="order"><span class="number">'+(i+1)+'</span><span>'+order.label+'<em>'+order.cost+'</em></span></button>').join('')
  Array.from($('choices').children).forEach((button,i) => { button.onclick = () => select(i) })
  select(0)
  analyze()
}
$('custom').onsubmit = event => {
  event.preventDefault()
  const config = Object.fromEntries([...new FormData(event.target)].map(([k,v]) => [k, Number(v)]))
  const next = match(lane, config)
  setback = config
  run = next
  event.target.parentElement.open = false
  render()
  $('title').scrollIntoView()
}
$('analysis').parentElement.ontoggle = analyze
$('commit').onclick = () => {
  if (run.state.result) return $('restart').click()
  run.commit(options[selected].id)
  render()
  $('choices').firstElementChild?.focus({preventScroll:true})
}
$('rewind').onclick = () => {
  const record = run.record()
  record.steps.pop()
  run = replay(record)
  render()
}
$('save').onclick = () => {
  const link = document.createElement('a')
  link.download = 'boss-fight-'+lane.id+'.json'
  link.href = URL.createObjectURL(new Blob([JSON.stringify(run.record(), null, 2)], { type:'application/json' }))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
$('load').onclick = () => $('file').click()
$('file').onchange = async () => {
  const file = $('file').files[0]
  if (!file) return
  $('file').value = ''
  try {
    if (file.size > 65536) throw Error()
    const record = JSON.parse(await file.text())
    run = replay(record)
    lane = rules(record.lane)
    setback = run.state.config
    render()
  } catch {
    $('error').textContent = 'Could not verify this replay. Choose an unchanged Boss Fight JSON file under 64 KiB.'
  }
}
for (const id of ['ground','ship']) $(id).onclick = () => open(id)
open('ground')
