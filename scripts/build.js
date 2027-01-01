import { ground, match } from '../src/index.js'
import { board } from '../lab/board.js'
import { build } from 'esbuild'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const bundle = await build({
  entryPoints: ['lab/app.js'], bundle: true, write: false, format: 'iife',
  target: 'es2022', legalComments: 'none', charset: 'utf8'
})
const page = readFileSync('lab/index.html','utf8')
  .replace('<!--BRAND-->', () => readFileSync('docs/mark.svg','utf8')
    .replace('<svg ', '<svg aria-hidden="true" ')
    .replace('width="64" height="64"', 'width="36" height="36"'))
  .replace('/*STYLE*/', () => readFileSync('lab/style.css','utf8'))
  .replace('/*SCRIPT*/', () => bundle.outputFiles[0].text)
mkdirSync('dist', { recursive:true })
writeFileSync('dist/boss-fight.html', page)
const m = match(ground)
const svg = board('ground', m.state, m.options()[0].outcomes[0])
writeFileSync('dist/yard.svg', svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-weight="bold" '))
