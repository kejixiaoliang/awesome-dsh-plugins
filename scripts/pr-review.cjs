'use strict';
const lib = require('./catalog-lib.cjs');

module.exports = async function review({ github, context, core }) {
  const pr = context.payload.pull_request
  const { owner, repo } = context.repo
  if (!pr || (pr.author_association === 'OWNER' && pr.head.repo?.full_name === pr.base.repo.full_name)) return
  const number = pr.number
  const files = await github.paginate(github.rest.pulls.listFiles, { owner, repo, pull_number: number, per_page: 100 })
  const generated = /^(README(?:\.zh)?\.md|INDEX\.md|web\/data\.js)$/
  const source = files.filter(f => /^plugins\/[^/]+\.md$/.test(f.filename))
  const derived = files.filter(f => generated.test(f.filename))
  if (!source.length && !derived.length) return
  const fix = [], manual = [], duplicates = [], notes = []
  const baseSha = pr.base.sha
  async function readFile(path, ref, repositoryOwner = owner, repository = repo) {
    const { data } = await github.rest.repos.getContent({ owner: repositoryOwner, repo: repository, path, ref })
    if (Array.isArray(data) || data.encoding !== 'base64') throw new Error('File unavailable')
    return Buffer.from(data.content, 'base64').toString('utf8')
  }
  const candidates = []
  for (const f of source) {
    if (!f.patch) { manual.push('Missing/truncated patch: ' + f.filename); continue }
    const parsed = lib.patchEntries(f.patch)
    if (parsed.invalid.length) fix.push('Use canonical owner/repository URLs and the required entry format in ' + f.filename)
    if (parsed.changed.length || parsed.removed.length) manual.push('Existing entries were edited or removed: ' + f.filename)
    for (const e of parsed.added) candidates.push({ ...e, path: f.filename })
  }
  if (derived.length) fix.push('Do not edit generated README, INDEX or web/data.js; edit source category files instead.')
  if (!source.length) fix.push('No authoritative category source file was changed.')
  if (candidates.length > 3 || new Set(candidates.map(c => c.path)).size > 1) fix.push('Split into independently reviewable submissions, at most 3 new entries in one category.')
  const unrelated = files.filter(f => !/^plugins\/[^/]+\.md$/.test(f.filename) && f.filename !== 'data/descriptions-en.json' && !generated.test(f.filename))
  if (unrelated.length) manual.push('Additional changes need separate review: ' + unrelated.map(f => f.filename).slice(0, 10).join(', '))
  if (!candidates.length && source.length) manual.push('No new canonical repository detected; review as an existing-entry change.')
  if (candidates.length && candidates.length <= 3) {
    try {
      const taxonomy = JSON.parse(await readFile('data/taxonomy.json', baseSha))
      const categoryPaths = taxonomy.categories.map(c => 'plugins/' + c.file)
      if (candidates.some(c => !categoryPaths.includes(c.path))) fix.push('Use an existing taxonomy category.')
      const contents = await Promise.all(categoryPaths.map(p => readFile(p, baseSha)))
      const baseKeys = new Set(contents.flatMap(t => t.split(/\r?\n/).map(lib.parseEntry).filter(Boolean).map(e => e.key)))
      const headRepo = pr.head.repo
      let en = {}
      try { en = JSON.parse(await readFile('data/descriptions-en.json', pr.head.sha, headRepo.owner.login, headRepo.name)) }
      catch { manual.push('Unable to read the English description map from the PR head.') }
      const seen = new Set()
      for (const c of candidates) {
        if (baseKeys.has(c.key) || seen.has(c.key)) { duplicates.push(c.full); continue }
        seen.add(c.key)
        if (typeof en[c.key] !== 'string' || !en[c.key].trim()) fix.push('Missing English description: ' + c.full)
        const [candidateOwner, candidateRepo] = c.full.split('/')
        try {
          const { data: info } = await github.rest.repos.get({ owner: candidateOwner, repo: candidateRepo })
          if (info.private || info.archived) { manual.push('Private/archived repository: ' + c.full); continue }
          if (info.full_name.toLowerCase() !== c.key) fix.push('Use current canonical repository: ' + info.full_name)
          const spdx = info.license?.spdx_id
          if (!spdx || spdx === 'NOASSERTION') manual.push('License declaration needs inspection: ' + c.full)
          const [{ data: root }, { data: readme }] = await Promise.all([
            github.rest.repos.getContent({ owner: candidateOwner, repo: candidateRepo, path: '' }),
            github.rest.repos.getReadme({ owner: candidateOwner, repo: candidateRepo })
          ])
          const body = readme.encoding === 'base64' ? Buffer.from(readme.content, 'base64').toString('utf8').slice(0, 100000) : ''
          if (!/DeepSeek[\s-]+Harness|\bDSH\b|@deepseek-ai\/dsh/i.test(body)) manual.push('Explicit DSH compatibility needs evidence: ' + c.full)
          if (!Array.isArray(root) || !root.some(f => /^(src|lib|plugin[s]?|packages|skills|app|package\.json|index\.[cm]?[jt]s|SKILL\.md|cordis\.patch\.yml|dsh\.plugin\.json)$/i.test(f.name))) manual.push('Source or install manifest needs inspection: ' + c.full)
          if (/credential|password|sandbox|permission|remote access|browser control|permanent delete|auto.check.in|third.party artwork|凭据|密码|沙箱|权限|远程访问|浏览器控制|永久删除|自动签到|素材授权/i.test((info.description || '') + '\n' + body.slice(0, 12000))) manual.push('Sensitive capability; human review required: ' + c.full)
          notes.push(c.full + ' — public, active; license metadata: ' + (spdx || 'unrecognized'))
        } catch (e) { manual.push('Repository/README metadata unavailable: ' + c.full + ' (HTTP ' + (e.status || 'unknown') + ')') }
      }
    } catch (e) { manual.push('Base/head metadata could not be fully checked; human review required.') }
  }
  if (duplicates.length && duplicates.length < candidates.length) fix.push('Remove duplicate entries: ' + duplicates.join(', '))
  const status = candidates.length && duplicates.length === candidates.length ? 'catalog:duplicate' : fix.length ? 'catalog:needs-fix' : manual.length ? 'catalog:needs-review' : 'catalog:metadata-ok'
  const labels = { 'catalog:duplicate': 'd4c5f9', 'catalog:needs-fix': 'e99695', 'catalog:needs-review': 'fbca04', 'catalog:metadata-ok': '0e8a16' }
  try {
    for (const [name, color] of Object.entries(labels)) {
      try { await github.rest.issues.getLabel({ owner, repo, name }) }
      catch (e) { if (e.status === 404) try { await github.rest.issues.createLabel({ owner, repo, name, color }) } catch (createError) { if (createError.status !== 422) throw createError } else throw e }
    }
    const existing = (await github.rest.issues.listLabelsOnIssue({ owner, repo, issue_number: number, per_page: 100 })).data
    for (const label of existing) if (label.name in labels && label.name !== status) await github.rest.issues.removeLabel({ owner, repo, issue_number: number, name: label.name })
    await github.rest.issues.addLabels({ owner, repo, issue_number: number, labels: [status] })
  } catch (e) { core.warning('Could not update review labels: ' + (e.status || 'unknown')) }
  const marker = '<!-- catalog-auto-review -->'
  const lines = [marker, '## Catalog submission pre-check / 投稿自动初审', '', '**' + status + '**', '', 'New canonical entries detected: ' + candidates.length, '', ...fix.map(s => '- Needs fix: ' + s), ...manual.map(s => '- Manual review: ' + s), ...duplicates.map(s => '- Duplicate: ' + s), ...notes.map(s => '- ' + s), '', 'This is a metadata/format pre-check only. Human approval remains required; no plugin code is executed, no PR is auto-merged or auto-closed.']
  const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number: number, per_page: 100 })
  const prior = comments.find(c => c.user?.type === 'Bot' && c.body?.startsWith(marker))
  if (prior) await github.rest.issues.updateComment({ owner, repo, comment_id: prior.id, body: lines.join('\n').slice(0, 60000) })
  else await github.rest.issues.createComment({ owner, repo, issue_number: number, body: lines.join('\n').slice(0, 60000) })
}
