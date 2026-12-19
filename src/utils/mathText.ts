export type MathTextPart =
  | { kind: 'text'; value: string }
  | { kind: 'math'; value: string; display: boolean }

interface MathDelimiter {
  open: string
  close: string
  display: boolean
}

const MATH_FUNCTIONS = new Set(['det', 'cos', 'sin', 'tan', 'exp', 'ln', 'log', 'max', 'min', 'lim', 'Re', 'Im'])
const DELIMITERS: MathDelimiter[] = [
  { open: '$$', close: '$$', display: true },
  { open: '\\[', close: '\\]', display: true },
  { open: '\\(', close: '\\)', display: false },
  { open: '$', close: '$', display: false }
]

const GREEK_COMMANDS: Record<string, string> = {
  'α': '\\alpha',
  'β': '\\beta',
  'γ': '\\gamma',
  'δ': '\\delta',
  'ε': '\\epsilon',
  'θ': '\\theta',
  'λ': '\\lambda',
  'μ': '\\mu',
  'π': '\\pi',
  'ρ': '\\rho',
  'σ': '\\sigma',
  'φ': '\\phi',
  'ω': '\\omega',
  'Γ': '\\Gamma',
  'Δ': '\\Delta',
  'Θ': '\\Theta',
  'Λ': '\\Lambda',
  'Π': '\\Pi',
  'Σ': '\\Sigma',
  'Φ': '\\Phi',
  'Ω': '\\Omega'
}

const SUBSCRIPT_DIGITS: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9'
}

function isEscaped(text: string, index: number): boolean {
  let slashes = 0
  for (let cursor = index - 1; cursor >= 0 && text[cursor] === '\\'; cursor -= 1) slashes += 1
  return slashes % 2 === 1
}

function findClosingDelimiter(text: string, from: number, delimiter: MathDelimiter): number {
  for (let cursor = from; cursor <= text.length - delimiter.close.length; cursor += 1) {
    if (!text.startsWith(delimiter.close, cursor) || isEscaped(text, cursor)) continue
    if (delimiter.close === '$' && text.startsWith('$$', cursor)) continue
    return cursor
  }
  return -1
}

function findDelimiterAt(text: string, index: number): MathDelimiter | undefined {
  if (isEscaped(text, index)) return undefined
  for (const delimiter of DELIMITERS) {
    if (text.startsWith(delimiter.open, index)) return delimiter
  }
  return undefined
}

export function isPureLatex(text: string): boolean {
  const trimmed = text.trim()
  if (!trimmed || /[.!?؟]/.test(trimmed) || !(/\\[A-Za-z]+|[\^_{}]/.test(trimmed))) return false

  const words = trimmed
    .replace(/\\[A-Za-z]+/g, ' ')
    .match(/[A-Za-zÀ-ÖØ-öø-ÿ]{2,}/g) ?? []

  return words.every((word) => MATH_FUNCTIONS.has(word))
}

export function parseMathText(text: string): MathTextPart[] {
  const parts: MathTextPart[] = []
  let cursor = 0
  let plainStart = 0
  let hasDelimitedMath = false

  while (cursor < text.length) {
    const delimiter = findDelimiterAt(text, cursor)
    if (!delimiter) {
      cursor += 1
      continue
    }

    const closeAt = findClosingDelimiter(text, cursor + delimiter.open.length, delimiter)
    if (closeAt < 0) {
      cursor += delimiter.open.length
      continue
    }

    if (cursor > plainStart) parts.push({ kind: 'text', value: text.slice(plainStart, cursor) })
    parts.push({
      kind: 'math',
      value: text.slice(cursor + delimiter.open.length, closeAt),
      display: delimiter.display
    })
    hasDelimitedMath = true
    cursor = closeAt + delimiter.close.length
    plainStart = cursor
  }

  if (plainStart < text.length) parts.push({ kind: 'text', value: text.slice(plainStart) })
  if (!hasDelimitedMath && isPureLatex(text)) return [{ kind: 'math', value: text, display: false }]
  return parts.length > 0 ? parts : text ? [{ kind: 'text', value: text }] : []
}

export function normalizePhysicsShorthand(source: string): string {
  let normalized = source
    .replace(/\\(ddot|dot)(?:\s+|(?=\\))(\{[^{}]*\}|\\[A-Za-z]+|[A-Za-z])/g, '\\$1{$2}')
    .replace(/\\omega_0\^2(?=[A-Za-z])/g, '\\omega_0^2 ')
    .replace(/\\omega_0(?=[A-Za-z])/g, '\\omega_0 ')
    .replace(/([ωδθαβγλμπρσφ])([₀₁₂₃₄₅₆₇₈₉])/g, (_, symbol: string, digit: string) => {
      const command = GREEK_COMMANDS[symbol]
      return command ? `${command}_{${SUBSCRIPT_DIGITS[digit]}}` : symbol
    })
    .replace(/[²³¹]/g, (power) => `^${power === '²' ? '2' : power === '³' ? '3' : '1'}`)

  normalized = normalized.replace(/[α-ωΑ-Ω]/g, (symbol) => {
    const command = GREEK_COMMANDS[symbol]
    return command ? `${command} ` : symbol
  })
  return normalized
    .replace(/\\(omega|theta|lambda|alpha|beta|gamma|delta|epsilon|phi|pi|mu|rho|sigma)\s+(?=[_^])/g, '\\$1')
    .replace(/\bEc\b/g, 'E_c')
    .replace(/\bEp\b/g, 'E_p')
    .replace(/−/g, '-')
    .replace(/(^|[^\\A-Za-z])(cos|sin|tan|det|ln|log|exp)(?=\s*\()/g, '$1\\$2')
}
