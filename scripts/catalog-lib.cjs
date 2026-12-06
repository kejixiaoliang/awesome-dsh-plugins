'use strict';

// Shared pure parsers for catalog validation and maintenance. Never execute plugin code.
const ENTRY_RE = /^-\s*\[([^\]]+)\]\(https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\)\s*—\s*(\S.*)$/;
const INSTALL_RE = /\s*·\s*\x60(dsh\s+plugin(?:\s+--profile(?:=|\s+)[A-Za-z0-9_.-]+)?\s+add\s+[^\x60]+)\x60/;

function parseEntry(line) {
  const match = line.trimEnd().match(ENTRY_RE);
  if (!match) return null;
  return { name: match[1], full: match[2], key: match[2].toLowerCase(), description: match[3] };
}

function updateEntryStars(line, stars) {
  if (!parseEntry(line) || !Number.isSafeInteger(stars) || stars < 0) return line;
  const inst = line.match(INSTALL_RE);
  const cleaned = line.replace(INSTALL_RE, '').replace(/\s*⭐\s*\d+/g, '').trimEnd();
  const ticks = String.fromCharCode(96);
  return cleaned + (stars > 0 ? ' ⭐' + stars : '') + (inst ? ' · ' + ticks + inst[1] + ticks : '');
}

function patchEntries(patch) {
  const added = [], removed = [], invalid = [];
  for (const line of String(patch || '').split(/\r?\n/)) {
    if (!/^[+-]-\s*\[/.test(line)) continue;
    const entry = parseEntry(line.slice(1));
    if (!entry) { if (line[0] === '+') invalid.push(line.slice(1, 150)); continue; }
    (line[0] === '+' ? added : removed).push(entry);
  }
  const oldKeys = new Set(removed.map(e => e.key));
  return { added: added.filter(e => !oldKeys.has(e.key)), changed: added.filter(e => oldKeys.has(e.key)), removed, invalid };
}

function inspectRepository(entry, status, body) {
  const findings = [];
  if (status === 404 || status === 451) return [{ kind: 'unavailable', detail: 'HTTP ' + status }];
  if (status !== 200 || !body || !body.full_name) return [{ kind: 'unknown', detail: 'HTTP ' + status }];
  if (body.full_name.toLowerCase() !== entry.key) findings.push({ kind: 'renamed', detail: body.full_name });
  const markedArchived = /已归档|已弃用|（弃用）|Archived/i.test(entry.description || '');
  if (body.archived && !markedArchived) findings.push({ kind: 'archived', detail: 'GitHub archived=true; marker missing' });
  if (!body.archived && markedArchived) findings.push({ kind: 'marker-review', detail: 'Repository is no longer archived; review marker' });
  if (!body.license || !body.license.spdx_id) findings.push({ kind: 'license-unrecognized', detail: 'GitHub license metadata is null; inspect repository declarations' });
  else if (body.license.spdx_id === 'NOASSERTION') findings.push({ kind: 'license-review', detail: 'GitHub returned NOASSERTION; inspect license text' });
  return findings;
}
module.exports = { parseEntry, updateEntryStars, patchEntries, inspectRepository };
