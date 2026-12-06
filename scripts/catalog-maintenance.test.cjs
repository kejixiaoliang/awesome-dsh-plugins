const test = require('node:test')
const assert = require('node:assert/strict')
const lib = require('./catalog-lib.cjs')
const t = String.fromCharCode(96)
const entry = '- [sample](https://github.com/owner/repo) — sample'
test('canonical entries only', () => {
  assert.equal(lib.parseEntry(entry).key, 'owner/repo')
  assert.equal(lib.parseEntry('- [sample](https://github.com/owner/repo/tree/main) — sample'), null)
  assert.equal(lib.parseEntry('- [sample](https://github.com/owner/repo) — '), null)
})
test('star refresh preserves default and profiled installation commands at the end', () => {
  for (const cmd of ['dsh plugin add example', 'dsh plugin --profile web add github:owner/repo', 'dsh plugin --profile=desktop add @owner/package']) {
    const line = entry + ' ⭐1 · ' + t + cmd + t
    assert.equal(lib.updateEntryStars(line, 8), entry + ' ⭐8 · ' + t + cmd + t)
    assert.equal(lib.updateEntryStars(line, 0), entry + ' · ' + t + cmd + t)
    assert.equal(lib.updateEntryStars(entry + ' · ' + t + cmd + t + ' ⭐5', 2), entry + ' ⭐2 · ' + t + cmd + t)
  }
})
test('diff review ignores changed stars and detects genuine additions', () => {
  const parsed = lib.patchEntries('-' + entry + ' ⭐1\n+' + entry + ' ⭐2\n+- [new](https://github.com/owner/new) — new')
  assert.equal(parsed.changed.length, 1)
  assert.equal(parsed.added[0].key, 'owner/new')
})
test('metadata failures do not treat transient errors as dead; license states remain distinct', () => {
  const e = lib.parseEntry(entry)
  assert.equal(lib.inspectRepository(e, 429, null)[0].kind, 'unknown')
  assert.equal(lib.inspectRepository(e, 404, null)[0].kind, 'unavailable')
  assert.equal(lib.inspectRepository(e, 200, {full_name: 'owner/repo', archived: false, license: null})[0].kind, 'license-unrecognized')
  assert.equal(lib.inspectRepository(e, 200, {full_name: 'owner/repo', archived: false, license: {spdx_id:'NOASSERTION'}})[0].kind, 'license-review')
  const marked = lib.parseEntry(entry + '（已归档，仅供参考）')
  assert.deepEqual(lib.inspectRepository(marked, 200, {full_name:'owner/repo',archived:true,license:{spdx_id:'MIT'}}), [])
})
