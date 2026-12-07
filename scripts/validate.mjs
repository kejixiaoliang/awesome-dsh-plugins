// Local, network-free validation of canonical entries and bilingual descriptions.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import lib from './catalog-lib.cjs'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const taxonomy = JSON.parse(readFileSync(join(ROOT, 'data', 'taxonomy.json'), 'utf8'))
const en = JSON.parse(readFileSync(join(ROOT, 'data', 'descriptions-en.json'), 'utf8'))
const seen = new Map()
const errors = []
let total = 0
for (const c of taxonomy.categories) {
  const content = readFileSync(join(ROOT, 'plugins', c.file), 'utf8')
  for (const [i, line] of content.split(/\r?\n/).entries()) {
    if (!line.startsWith('- [')) continue
    const entry = lib.parseEntry(line)
    if (!entry) { errors.push(c.file + ':' + (i + 1) + ' invalid canonical entry'); continue }
    total++
    if (seen.has(entry.key)) errors.push('Duplicate ' + entry.full + ' in ' + c.file + ' and ' + seen.get(entry.key))
    else seen.set(entry.key, c.file)
    if (typeof en[entry.key] !== 'string' || !en[entry.key].trim()) errors.push('Missing English description: ' + entry.full)
    if (line.includes('\uFFFD')) errors.push('Encoding replacement character: ' + c.file + ':' + (i + 1))
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log('Validation passed: ' + total + ' entries, ' + seen.size + ' unique repositories, complete bilingual descriptions')
