// Exercise the published page with the same offline Chrome used for the browser lab.
import assert from 'node:assert/strict'
import { createReadStream, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { extname, resolve, sep } from 'node:path'
import { chromium } from 'playwright-core'

const dir = resolve('site/dist')
const types = {
  '.html':'text/html;charset=utf-8', '.js':'text/javascript', '.css':'text/css',
  '.mp4':'video/mp4', '.webp':'image/webp', '.svg':'image/svg+xml', '.wasm':'application/wasm',
  '.woff2':'font/woff2', '.json':'application/json', '.png':'image/png',
}
const prefix = '/boss-fight/'
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname
  const file = resolve(dir, path.slice(prefix.length) + (path.endsWith('/') ? 'index.html' : ''))
  if (!path.startsWith(prefix) || !file.startsWith(dir+sep) || !statSync(file,{throwIfNoEntry:false})?.isFile()) {
    res.writeHead(404).end()
    return
  }
  const size = statSync(file).size
  const part = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
  const start = part ? Number(part[1]) : 0
  const end = part?.[2] ? Math.min(Number(part[2]),size-1) : size-1
  if (start > end) { res.writeHead(416).end(); return }
  res.writeHead(part ? 206 : 200, {
    'Content-Type': types[extname(file)] || 'application/octet-stream',
    'Content-Length': end-start+1, 'Accept-Ranges':'bytes',
    ...(part ? { 'Content-Range': 'bytes '+start+'-'+end+'/'+size } : {}),
  })
  const stream = createReadStream(file,{start,end})
  res.on('close', () => stream.destroy())
  stream.pipe(res)
})
const browser = await chromium.launch({channel:'chrome',args:['--disable-gpu','--disable-webgl']})
try {
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const origin = 'http://127.0.0.1:'+server.address().port
  const url = origin+prefix
  for (const width of [1440,1024,768,390,320]) {
    const page = await browser.newPage({viewport:{width,height:900}, reducedMotion:'reduce'})
    const failures = []
    page.on('pageerror', e=>failures.push(e.message))
    page.on('response', r=>{if (r.status() >= 400) failures.push(r.status()+' '+r.url())})
    await page.route('**/*', r=>r.request().url().startsWith(origin+'/') ? r.continue() : r.abort())
    page.setDefaultTimeout(8500)
    await page.goto(url)
    const overflow = () => page.evaluate(()=>document.documentElement.scrollWidth > innerWidth)
    assert.equal(await overflow(),false)
    assert.equal(await page.locator('main').count(),1)
    assert.equal(await page.locator('#film').evaluate(v=>v.paused),true)
    await page.locator('#chapters button').first().waitFor()
    await page.evaluate(()=>document.fonts.ready)
    if (width <= 680) {
      const actions = await page.locator('.actions').boundingBox()
      const figure = await page.locator('figure#quay').boundingBox()
      assert.ok(actions.y + actions.height <= figure.y + 1, 'Actions must visually precede video figure to match DOM focus order')
    }
    if (width <= 390) {
      const brand = await page.locator('header > a').first().boundingBox()
      const menu = await page.locator('header summary').boundingBox()
      assert.ok(Math.abs((brand.y+brand.height/2)-(menu.y+menu.height/2))<4)
    }
    if (process.env.LANDING_SHOTS) await page.screenshot({path:resolve(process.env.LANDING_SHOTS,'home-'+width+'.png'),fullPage:true})
    if (width === 390) {
      await page.locator('#chapters button').last().click()
      await page.waitForFunction(()=>{
        const v=document.querySelector('video')
        return !v.paused && v.readyState>=2 && v.currentTime>=18.9 && v.currentTime<21
      })
      await page.evaluate(()=>document.querySelector('video').pause())
    } else {
      await page.locator('input[type="range"]').press('ArrowRight')
      await page.waitForFunction(()=>{
        const v=document.querySelector('video')
        return v.paused && v.readyState>=2 && v.currentTime>0
      })
    }
    await page.getByRole('button',{name:'Play demo',exact:true}).click()
    await page.waitForFunction(()=> document.querySelector('video').currentTime>0)
    await page.getByRole('button',{name:'Pause demo',exact:true}).click()
    await page.locator('input[type="range"]').press('End')
    await page.waitForFunction(()=>document.querySelector('video').currentTime>29.8)
    await page.locator('input[type="range"]').press('Home')
    await page.waitForFunction(()=>document.querySelector('video').currentTime<.2)
    for (const i of [2,0,1]) {
      const btn = page.locator('#chapters button').nth(i)
      await btn.focus()
      await btn.press('Enter')
      const t = Number(await btn.getAttribute('data-start'))
      await page.waitForFunction(t=>{
        const v = document.querySelector('video')
        return v.readyState >= 2 && !v.paused && v.currentTime >= t && v.currentTime < t + 1.5
      }, t)
      await page.evaluate(()=>document.querySelector('video').pause())
      await page.waitForFunction(i=>document.querySelectorAll('#chapters button')[i].getAttribute('aria-current')==='true',i)
    }
    assert.deepEqual(await page.locator('video').evaluate(v=>[v.videoWidth,v.videoHeight,Math.round(v.duration)]),[1280,800,30])
    assert.match(await page.locator('[data-trial]:visible').innerText(),/loses a plate/)
    await page.locator('[value="1"]').check()
    const moved = await page.locator('[data-trial]:visible').innerText()
    assert.match(moved,/Ellis takes a hit/)
    assert.doesNotMatch(moved,/loses a plate/)
    await page.locator('[value="2"]').check()
    assert.match(await page.locator('[data-trial]:visible').innerText(),/loses a plate/)
    await page.locator('#film-note a').click()
    await page.getByRole('heading',{name:'The Quay, turn by turn'}).waitFor()
    assert.equal(await overflow(),false)
    if (process.env.LANDING_SHOTS) await page.screenshot({path:resolve(process.env.LANDING_SHOTS,'guide-'+width+'.png')})
    if (width===390 || width===1440) {
      for (const t of [6.1,19,23.1]) {
        await page.locator('a[href*="?at='+t+'#quay"]').click()
        await page.waitForFunction(t=>{
          const v=document.querySelector('#film')
          return v?.paused && v.readyState>=2 && !v.seeking && Math.abs(v.currentTime-t)<0.1
        },t)
        await page.goBack()
      }
    }
    await page.locator('site-search button[data-open-modal]').click()
    await page.locator('dialog input').fill('foreleg')
    await page.locator('dialog a[href*="handbook/quay/"]').filter({hasText:/Quay|cut|foreleg/i}).first().waitFor()
    await page.keyboard.press('Escape')
    await page.goto(url+'handbook/')
    await page.waitForFunction(()=>document.querySelector('.quay-preview img')?.naturalWidth>0)
    if (process.env.LANDING_SHOTS) await page.screenshot({path:resolve(process.env.LANDING_SHOTS,'handbook-'+width+'.png')})
    assert.equal(await overflow(),false)
    assert.deepEqual(failures,[])
    await page.close()
    console.log('Verified chapters, two cover positions, handbook and search at',width)
  }
  const fallback = await browser.newPage({viewport:{width:390,height:844}})
  fallback.setDefaultTimeout(6000)
  await fallback.route('**/*', r=>{
    const href = r.request().url()
    return href.startsWith(origin+'/') && !href.endsWith('quay.mp4') ? r.continue() : r.abort()
  })
  await fallback.goto(url)
  await fallback.getByRole('button',{name:'Play demo',exact:true}).click()
  await fallback.locator('#unavailable a').click()
  await fallback.getByRole('heading',{name:'The Quay, turn by turn'}).waitFor()
  await fallback.close()
  console.log('Film unavailable. Verified text walkthrough fallback.')
} finally {
  await browser.close()
  server.close()
}
