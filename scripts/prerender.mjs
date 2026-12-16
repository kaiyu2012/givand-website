// Writes the rendered page into dist/index.html so search engines and link
// previews see the text without running JavaScript. Runs as part of `npm run build`.
import fs from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const file = 'dist/index.html'
const page = fs.readFileSync(file, 'utf8')
const empty = '<div id="root"></div>'
if (!page.includes(empty)) throw new Error(`prerender: ${empty} not found in ${file}`)
fs.writeFileSync(file, page.replace(empty, () => `<div id="root">${render()}</div>`))
fs.rmSync('dist-ssr', { recursive: true })
console.log('prerender: wrote dist/index.html')
