import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { readFileSync, existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { survey, ground, ship, replay } from '../../src/index.js'

assert.deepEqual(readFileSync('site/dist/play/index.html'), readFileSync('dist/boss-fight.html'))
assert.ok(existsSync('site/dist/pagefind/pagefind.js') || existsSync('site/dist/_pagefind/pagefind.js'))
for (const chapter of ['','ground','ship','quay','author','evidence']) {
  assert.ok(existsSync('site/dist/handbook/'+chapter+'/index.html'))
}
const browser = await chromium.launch({ channel:'chrome', args:['--disable-gpu','--disable-webgl'] })
try {
  const page = await browser.newPage({ offline:true })
  const errors = []
  page.on('pageerror', err => errors.push(err.message))
  page.on('request', req => { if (/^https?:/.test(req.url())) errors.push(req.url()) })
  page.setDefaultTimeout(4800)
  await page.coverage.startJSCoverage()
  await page.goto(pathToFileURL('site/dist/play/index.html').href)
  const click = selector => page.locator(selector).click()
  const value = selector => page.locator(selector).innerText()
  assert.equal(await page.locator('meta[http-equiv="Content-Security-Policy"]').count(), 1)
  assert.equal(await page.locator('a.skip-link[href="#main"]').count(), 1)
  assert.equal(await page.locator('main#main').count(), 1)
  await click('details:last-child summary')
  for (const lane of [ground, ship]) for (const [i,v] of lane.variants.entries()) {
    await click('#'+lane.id)
    if (i) await click('#variant')
    const report = survey(lane,v.config)
    assert.ok((await value('#analysis')).includes(report.line.join(' → ')))
    assert.equal(await page.locator('#analysis table caption').count(), 1)
    assert.equal(await page.locator('#analysis table thead th[scope="col"]').count(), 4)
    assert.ok(await page.locator('#analysis table tbody tr').count() >= 1)
    for (const order of report.line) {
      const label = lane.orders(lane.start()).find(o => o.id===order)?.label ??
        ({ lift:'Lift the gate', breach:'Shoot the latch', fire:'Return fire' })[order]
      await page.locator('.order').filter({hasText:label}).click()
      assert.ok((await value('#forecast')).length)
      await click('#commit')
    }
    assert.match(await value('#pick'),/brought home/i)
    const [download] = await Promise.all([page.waitForEvent('download'),click('#save')])
    const path = await download.path()
    const record = JSON.parse(readFileSync(path,'utf8'))
    assert.equal(replay(record).state.result,'rescued')
    await click('#rewind')
    assert.equal(await page.locator('#history li').count(),report.line.length-1)
    await click('#restart')
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'),click('#load')])
    await chooser.setFiles(path)
    await page.getByText('Play again').waitFor()
    await click('#commit')
    await page.setViewportSize({ width:i?360:1280, height:820 })
    assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth))
    console.log(lane.id,v.name,report.wins,report.paths,report.line.join(' '))
  }
  assert.match(await value('#analysis'), /tug comes first/)
  await click('details:first-of-type summary')
  await page.locator('input[name=gap]').fill('5')
  await page.locator('input[name=fuel]').fill('0')
  await click('#custom button')
  assert.match(await value('#stats'), /GAP 5/i)
  assert.doesNotMatch(await value('#choices'), /Full burn/)
  await click('#variant')
  assert.match(await value('#stats'), /GAP 4/i)
  const upload = buffer => page.locator('#file').setInputFiles({ name:'bad.json', mimeType:'application/json',buffer })
  await upload(Buffer.from('{"lane":"<b>"}'))
  await page.locator('#error').getByText(/Could not verify/).waitFor()
  await click('#restart')
  await upload(Buffer.alloc(65537))
  await page.locator('#error').getByText(/Could not verify/).waitFor()
  assert.deepEqual(errors,[])
  const data = await page.coverage.stopJSCoverage()
  const script = data.find(e => e.url.endsWith('play/index.html') && e.source?.includes('function board('))
  const hit = new Uint8Array(script.source.length)
  // Outer ranges first so unexecuted nested functions and branches take precedence.
  const ranges = script.functions.flatMap(fn => fn.ranges)
  ranges.sort((a,b) => (b.endOffset-b.startOffset)-(a.endOffset-a.startOffset))
  for (const r of ranges) hit.fill(Number(r.count>0), r.startOffset, r.endOffset)
  const active = hit.reduce((a,b) => a+b,0)/hit.length
  console.log('Browser bundle executed characters', (100*active).toFixed(2)+'%')
  assert.ok(active >= .9)
} finally { await browser.close() }
