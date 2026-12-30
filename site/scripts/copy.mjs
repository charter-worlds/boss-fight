import { mkdirSync, copyFileSync } from 'node:fs'
mkdirSync('dist/play', { recursive:true })
copyFileSync('../dist/yard.svg', 'dist/yard.svg')
copyFileSync('../dist/boss-fight.html', 'dist/play/index.html')
