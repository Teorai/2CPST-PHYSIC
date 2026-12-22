import fs from 'node:fs';
const lines = fs.readFileSync('src/data/seed.ts', 'utf8').split('\n');
for (let i = 376; i <= 392; i += 1) console.log(`${i + 1}: [${lines[i]}]`);