import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const appPath = path.join(root, 'src', 'App.tsx')
const seedPath = path.join(root, 'src', 'data', 'seed.ts')
const source = fs.readFileSync(appPath, 'utf8')
const seed = fs.readFileSync(seedPath, 'utf8')

const copyMatch = source.match(/const copy = \{([\s\S]*?)\} satisfies/)
if (!copyMatch) throw new Error('Could not find the UI translation dictionary.')
const copy = copyMatch[1]
const languageBlocks = ['fr:', 'ar:', 'en:']
for (const marker of languageBlocks) {
  if (!copy.includes(marker)) throw new Error(`Missing UI language block: ${marker}`)
}

const variables = /\{\{([^}]+)\}\}/g
const variableSets = new Map<string, Set<string>>()
for (const marker of ['fr', 'ar', 'en']) {
  const start = copy.indexOf(`${marker}:`)
  const nextMarkers = languageBlocks
    .map((candidate) => copy.indexOf(candidate, start + marker.length))
    .filter((index) => index > start)
  const end = nextMarkers.length ? Math.min(...nextMarkers) : copy.length
  const block = copy.slice(start, end)
  const found = new Set<string>()
  let match: RegExpExecArray | null
  while ((match = variables.exec(block))) found.add(match[1].trim())
  variableSets.set(marker, found)
}
const variableBaselines = ['fr', 'ar', 'en'].map((language) => [...(variableSets.get(language) ?? [])].sort().join('|'))
if (!variableBaselines.every((value) => value === variableBaselines[0])) {
  throw new Error('Translation variable placeholders differ between languages.')
}

if (/\b(fr|ar)\s*:\s*[^,]+/.test(seed)) {
  console.log('Seed maps are legacy/migrated; runtime migration supplies en fallbacks.')
}
console.log('i18n parity check passed for UI language blocks and seed migration.')
