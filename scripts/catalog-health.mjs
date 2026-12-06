// Read-only repository metadata audit; does not install or run third-party code.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import lib from './catalog-lib.cjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const token = process.env.GITHUB_TOKEN
if (!token) throw new Error('GITHUB_TOKEN is required')
const taxonomy = JSON.parse(readFileSync(join(root, 'data', 'taxonomy.json'), 'utf8'))
const entries = new Map()
for (const c of taxonomy.categories) {
  for (const line of readFileSync(join(root, 'plugins', c.file), 'utf8').split(/\r?\n/)) {
    const entry = lib.parseEntry(line)
    if (entry) entries.set(entry.key, { ...entry, category: c.id })
  }
}
const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'awesome-dsh-catalog-health' }
const rows = [...entries.values()]
let index = 0
const results = []
async function worker() {
  while (index < rows.length) {
    const entry = rows[index++]
    try {
      const response = await fetch('https://api.github.com/repos/' + entry.full, { headers, signal: AbortSignal.timeout(20000) })
      const body = response.ok ? await response.json() : null
      results.push({ repository: entry.full, category: entry.category, http: response.status, archived: body?.archived ?? null, license: body?.license?.spdx_id ?? null, canonical: body?.full_name ?? null, findings: lib.inspectRepository(entry, response.status, body) })
    } catch (error) {
      results.push({ repository: entry.full, category: entry.category, http: null, archived: null, license: null, canonical: null, findings: [{ kind: 'unknown', detail: 'Network/timeout error' }] })
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker))
results.sort((a, b) => a.repository.localeCompare(b.repository))
const counts = {}
for (const r of results) for (const f of r.findings) counts[f.kind] = (counts[f.kind] || 0) + 1
const affected = results.filter(r => r.findings.length)
const summary = { checkedAt: new Date().toISOString(), total: results.length, affected: affected.length, knownArchived: results.filter(r => r.archived && !r.findings.some(f => f.kind === 'archived')).length, counts, results }
writeFileSync(join(root, 'catalog-health.json'), JSON.stringify(summary, null, 2) + '\n')
const escape = s => String(s).replace(/\|/g, '\\|').replace(/[\r\n]/g, ' ')
const lines = ['# Catalog health / 目录健康巡检', '', 'Checked: ' + summary.checkedAt, '', 'Repositories checked: **' + summary.total + '**; affected: **' + summary.affected + '**; already marked archived: **' + summary.knownArchived + '**.', '', 'This is metadata evidence only. A null or NOASSERTION GitHub license field is not proof that a repository lacks a license. Verify license text and package declarations. Never auto-delete on transient errors or a single 404.', '', '| Finding | Count |', '|---|---:|', ...Object.entries(counts).sort().map(([k,v]) => '| ' + k + ' | ' + v + ' |'), '', '| Repository | Category | HTTP | License | Finding |', '|---|---|---|---|---|', ...affected.map(r => '| ' + escape(r.repository) + ' | ' + r.category + ' | ' + (r.http ?? 'unknown') + ' | ' + escape(r.license ?? 'unrecognized') + ' | ' + r.findings.map(f => escape(f.kind + ': ' + f.detail)).join('; ') + ' |'), '', 'Review before changing the catalog; no third-party code was executed. Historical links and known archive markers are retained separately.']
writeFileSync(join(root, 'catalog-health.md'), lines.join('\n') + '\n')
console.log(JSON.stringify({ total: summary.total, affected: summary.affected, counts }))
