import fs from 'node:fs';
const c = fs.readFileSync('src/data/seed.ts', 'utf8');
console.log('makeQuestion occurrences:', (c.match(/makeQuestion/g) || []).length);
console.log('q-ch1-8 present:', c.includes('q-ch1-8'));
console.log('length:', c.length);