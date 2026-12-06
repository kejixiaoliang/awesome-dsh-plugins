'use strict';
// Maintain one open automated issue per report type. Do not touch human-authored issues.
module.exports = async function updateReport({ github, context, title, body, hasFindings }) {
  const { owner, repo } = context.repo
  const open = await github.paginate(github.rest.issues.listForRepo, { owner, repo, state: 'open', labels: 'automated,report', per_page: 100 })
  const reports = open.filter(i => !i.pull_request && i.title === title && i.user?.type === 'Bot')
  const existing = reports[0]
  if (hasFindings) {
    const text = String(body).slice(0, 60000)
    if (existing) await github.rest.issues.update({ owner, repo, issue_number: existing.number, body: text })
    else await github.rest.issues.create({ owner, repo, title, body: text, labels: ['automated', 'report'] })
    for (const duplicate of reports.slice(1)) await github.rest.issues.update({ owner, repo, issue_number: duplicate.number, state: 'closed', state_reason: 'duplicate' })
  } else {
    for (const item of reports) {
      await github.rest.issues.createComment({ owner, repo, issue_number: item.number, body: 'Latest automated check found no remaining issues.' })
      await github.rest.issues.update({ owner, repo, issue_number: item.number, state: 'closed', state_reason: 'completed' })
    }
  }
}
