export function canonicalTerm(term: string): string {
  return term
    .replace(/\\(?:,|!|;|quad|qquad)/g, '')
    .replace(/[${}()[\]\\]/g, '')
    .replace(/\s+/g, '')
    .replace(/½/g, '\\frac12')
    .replace(/ẋ/g, '\\dot{x}')
    .replace(/θ̇/g, '\\dot{\\theta}')
    .replace(/[²³]/g, (match) => match === '²' ? '2' : '3')
    .toLowerCase()
}

export function normalizeSignedTerms(expression: string): string[] {
  const cleaned = expression.replace(/\$|\\displaystyle/g, '').trim()
  const terms: string[] = []
  let current = ''
  let sign = '+'
  for (let index = 0; index < cleaned.length; index += 1) {
    const char = cleaned[index]
    if (char === '+' || char === '-') {
      if (current.trim()) terms.push(`${sign}${canonicalTerm(current.trim())}`)
      sign = char
      current = ''
    } else {
      current += char
    }
  }
  if (current.trim()) terms.push(`${sign}${canonicalTerm(current.trim())}`)
  return [...new Set(terms)].sort()
}

export function validateEquationBuilder(answer: string, acceptedAnswers: string[]): {
  correct: boolean
  missing: string[]
  extra: string[]
} {
  const actual = normalizeSignedTerms(answer)
  const actualSet = new Set(actual)
  let bestMissing: string[] = []
  let bestExtra: string[] = []
  let bestDistance = Number.POSITIVE_INFINITY
  let correct = false
  for (const accepted of acceptedAnswers) {
    const expected = normalizeSignedTerms(accepted)
    const expectedSet = new Set(expected)
    const missing = expected.filter((term) => !actualSet.has(term))
    const extra = actual.filter((term) => !expectedSet.has(term))
    if (missing.length === 0 && extra.length === 0) {
      correct = true
      bestMissing = []
      bestExtra = []
      break
    }
    if (missing.length + extra.length < bestDistance) {
      bestDistance = missing.length + extra.length
      bestMissing = missing
      bestExtra = extra
    }
  }
  return { correct, missing: bestMissing, extra: bestExtra }
}
