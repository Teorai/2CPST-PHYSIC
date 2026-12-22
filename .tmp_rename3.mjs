import fs from 'node:fs';
const file = 'src/data/seed.ts';
const content = fs.readFileSync(file, 'utf8');
const lines = content.split('\n');
const additionalStart = lines.findIndex((l) => l.includes('// --- Additional Chapter 1'));
if (additionalStart < 0) { console.error('marker not found'); process.exit(1); }
const idRegex = /makeQuestion\('(q-ch\d+-\d+)'/;
const globalIds = [];
for (let i = 0; i < lines.length; i += 1) { const m = lines[i].match(idRegex); if (m) globalIds.push({ id: m[1], lineIndex: i }); }
const globalCounts = new Map();
for (const { id } of globalIds) globalCounts.set(id, (globalCounts.get(id) ?? 0) + 1);
const existingNumbers = {};
for (const { id } of globalIds) { const m = id.match(/^q-(ch\d+)-(\d+)$/); if (!m) continue; const c = m[1]; const n = Number(m[2]); existingNumbers[c] = Math.max(existingNumbers[c] ?? 0, n); }
const renamesByLine = new Map();
for (const { id, lineIndex } of globalIds) {
  if ((globalCounts.get(id) ?? 0) <= 1) continue;
  if (lineIndex < additionalStart) continue;
  const m = id.match(/^(q-(ch\d+))-(\d+)$/); if (!m) continue;
  const prefix = m[2];
  let num = (existingNumbers[prefix] ?? 15) + 1;
  let newId = `q-${prefix}-${num}`;
  while (globalCounts.has(newId)) { num += 1; newId = `q-${prefix}-${num}`; }
  renamesByLine.set(lineIndex, newId);
  globalCounts.set(id, (globalCounts.get(id) ?? 1) - 1);
  globalCounts.set(newId, 1);
}
console.log(`Renaming ${renamesByLine.size} additional occurrences:`);
for (const [li, nid] of [...renamesByLine.entries()].sort((a, b) => a[0] - b[0])) console.log(`  line ${li + 1}: -> ${nid}`);
for (const [li, nid] of [...renamesByLine.entries()].sort((a, b) => b[0] - a[0])) {
  lines[li] = lines[li].replace(/(makeQuestion\(')(q-ch\d+-\d+)(')/, `$1${nid}$3`);
}
fs.writeFileSync(file, lines.join('\n'));
console.log('Done.');