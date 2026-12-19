import fs from 'node:fs'

const input = process.argv[2]
if (!input) throw new Error('Usage: npx vite-node scripts/migrate-modules.ts <content.json>')
const data = JSON.parse(fs.readFileSync(input, 'utf8')) as {
  chapters?: Array<Record<string, unknown>>
  questions?: Array<Record<string, unknown>>
}

for (const chapter of data.chapters ?? []) {
  chapter.moduleId = chapter.moduleId ?? 'physique_03'
  if (Array.isArray(chapter.lessons)) {
    for (const lesson of chapter.lessons as Array<Record<string, unknown>>) {
      lesson.moduleId = lesson.moduleId ?? 'physique_03'
    }
  }
}
for (const question of data.questions ?? []) question.moduleId = question.moduleId ?? 'physique_03'

const output = input.replace(/\.json$/i, '.migrated.json')
fs.writeFileSync(output, JSON.stringify(data, null, 2))
console.log(`Migrated module IDs written to ${output}`)
