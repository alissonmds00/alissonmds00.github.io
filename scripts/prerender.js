// Coloca o HTML do App dentro de dist/index.html, para o conteúdo existir sem JavaScript.
import { readFile, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'

const MARKER = '<!--app-html-->'
const page = new URL('../dist/index.html', import.meta.url)
const template = await readFile(page, 'utf-8')

if (!template.includes(MARKER)) {
  throw new Error(`Marcador ${MARKER} não encontrado em dist/index.html`)
}

await writeFile(page, template.replace(MARKER, () => render()))
