import fs from 'node:fs';
const c = fs.readFileSync('.tmp_head_seed.ts', 'utf8');
const ids = [...c.matchAll(/makeQuestion\('(q-ch\d+-\d+)'/g)].map(m => m[1]);
const counts = new Map(); for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
console.log('HEAD makeQuestion count:', ids.length);
const dups = [...counts.entries()].filter(([, n]) => n > 1);
console.log('HEAD dups:', dups);
const byCh = {};
for (const id of ids) { const m = id.match(/q-(ch\d+)-/); if (m) byCh[m[1]] = (byCh[m[1]] || 0) + 1; }
console.log('HEAD per chapter:', byCh);