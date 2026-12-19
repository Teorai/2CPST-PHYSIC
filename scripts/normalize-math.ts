import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import * as ts from 'typescript'
import katex from 'katex'
import { isPureLatex, normalizePhysicsShorthand, parseMathText } from '../src/utils/mathText'

interface SourceEdit {
  start: number
  end: number
  replacement: string
  before: string
  after: string
  context: string
}

const sourcePath = resolve('src/data/seed.ts')
const source = readFileSync(sourcePath, 'utf8')
const sourceFile = ts.createSourceFile(sourcePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
const allowedMathWords = new Set(['det', 'cos', 'sin', 'tan', 'exp', 'ln', 'log', 'max', 'min', 'lim', 'Re', 'Im'])
const changed: SourceEdit[] = []
const unparsed: string[] = []

function propertyName(property: ts.PropertyName | undefined): string | undefined {
  if (!property) return undefined
  if (ts.isIdentifier(property) || ts.isStringLiteral(property)) return property.text
  return undefined
}

function getProperty(object: ts.ObjectLiteralExpression, name: string): ts.Expression | undefined {
  const property = object.properties.find((item) => ts.isPropertyAssignment(item) && propertyName(item.name) === name)
  return property && ts.isPropertyAssignment(property) ? property.initializer : undefined
}

function stringValue(expression: ts.Expression | undefined): string | undefined {
  return expression && ts.isStringLiteral(expression) ? expression.text : undefined
}

function isStandaloneEquation(text: string): boolean {
  const trimmed = text.trim()
  if (!trimmed || /[.!?؟:;]/.test(trimmed) || /[\u00C0-\u00FF\u0600-\u06FF]/.test(trimmed)) return false
  if (!/[=<>]|\\[A-Za-z]+|[\^_{}]/.test(trimmed)) return false
  const words = trimmed.replace(/\\[A-Za-z]+/g, ' ').match(/[A-Za-zÀ-ÖØ-öø-ÿ]{2,}/g) ?? []
  return words.every((word) => word.length <= 2 || allowedMathWords.has(word))
}

function wrapInlineMath(text: string): string {
  return text
    .replace(/ω\s*=\s*√\(([^()]*)\)/g, (_, radicand: string) => {
      const fraction = radicand.replace(/([A-Za-z0-9]+)\s*\/\s*([A-Za-z0-9]+)/g, '\\frac{$1}{$2}')
      return `$\\omega=\\sqrt{${fraction}}$`
    })
    .replace(/det\(([^)]*)\)\s*=\s*0/g, (_, matrix: string) => `$\\det(${matrix})=0$`)
    .replace(/Z_T\s*=\s*α/g, '$Z_T=\\alpha$')
    .replace(/\b(Ec\s*=\s*Ep|R\s*=\s*1|v\s*=\s*λf)\b/g, '$$$1$$')
    .replace(/e\^\{([^{}]*)\}/g, '$e^{$1}$')
    .replace(/(^|[^A-Za-z\\])δ(?=$|[^A-Za-z])/g, (_, before: string) => `${before}$\\delta$`)
    .replace(/(^|[^A-Za-z\\])ω₀(?=$|[^A-Za-z0-9])/g, (_, before: string) => `${before}$\\omega_0$`)
}

function normalizeText(text: string): string {
  const parts = parseMathText(text)
  if (parts.some((part) => part.kind === 'math')) {
    return parts.map((part) => {
      if (part.kind === 'text') return wrapInlineMath(part.value)
      const math = normalizePhysicsShorthand(part.value)
      return part.display ? `\\[${math}\\]` : `$${math}$`
    }).join('')
  }

  const wrapped = wrapInlineMath(text)
  if (wrapped !== text) return normalizeText(wrapped)
  if (isPureLatex(text) || isStandaloneEquation(text)) {
    return `$${normalizePhysicsShorthand(text.trim())}$`
  }

  return text
}

function validateMath(text: string, context: string): void {
  const parts = parseMathText(text)
  for (const part of parts) {
    if (part.kind !== 'math') continue
    try {
      katex.renderToString(normalizePhysicsShorthand(part.value), {
        throwOnError: true,
        strict: 'ignore',
        trust: false,
        output: 'mathml'
      })
    } catch (error) {
      unparsed.push(`${context}: ${JSON.stringify(text)} (${error instanceof Error ? error.message : String(error)})`)
    }
  }
}

function collectTextEdits(question: ts.ObjectLiteralExpression, questionId: string): void {
  for (const field of ['prompt', 'choices', 'explanation']) {
    const expression = getProperty(question, field)
    if (!expression) continue

    const visit = (node: ts.Node, locale: string) => {
      if (ts.isPropertyAssignment(node)) {
        visit(node.initializer, propertyName(node.name) ?? locale)
        return
      }
      if (ts.isStringLiteral(node)) {
        const context = `${questionId}.${field}.${locale}`
        const normalized = normalizeText(node.text)
        validateMath(normalized, context)
        if (normalized !== node.text) {
          changed.push({
            start: node.getStart(sourceFile),
            end: node.getEnd(),
            replacement: JSON.stringify(normalized),
            before: node.text,
            after: normalized,
            context
          })
        } else if (/\\[A-Za-z]+/.test(node.text) && !parseMathText(node.text).some((part) => part.kind === 'math')) {
          unparsed.push(`${context}: math command inside prose needs explicit delimiters: ${JSON.stringify(node.text)}`)
        }
        return
      }
      ts.forEachChild(node, (child) => visit(child, locale))
    }

    visit(expression, field)
  }
}

const seedDeclaration = sourceFile.statements
  .filter(ts.isVariableStatement)
  .flatMap((statement) => statement.declarationList.declarations)
  .find((declaration) => ts.isIdentifier(declaration.name) && declaration.name.text === 'seedData')

const seedObject = seedDeclaration?.initializer && ts.isObjectLiteralExpression(seedDeclaration.initializer)
  ? seedDeclaration.initializer
  : undefined
const questions = seedObject && getProperty(seedObject, 'questions')

if (!questions || !ts.isArrayLiteralExpression(questions)) {
  throw new Error('Could not locate seedData.questions in src/data/seed.ts')
}

for (const question of questions.elements) {
  if (!ts.isObjectLiteralExpression(question)) continue
  const id = stringValue(getProperty(question, 'id')) ?? 'unknown-question'
  collectTextEdits(question, id)
}

console.log(`Math normalization report (${changed.length} change(s), ${unparsed.length} unparsed item(s))`)
for (const edit of changed) {
  console.log(`CHANGED ${edit.context}\n  from: ${JSON.stringify(edit.before)}\n  to:   ${JSON.stringify(edit.after)}`)
}
for (const item of unparsed) console.log(`UNPARSED ${item}`)

if (process.argv.includes('--write') && changed.length > 0) {
  const updated = changed
    .sort((left, right) => right.start - left.start)
    .reduce((content, edit) => content.slice(0, edit.start) + edit.replacement + content.slice(edit.end), source)
  writeFileSync(sourcePath, updated, 'utf8')
  console.log(`Updated ${sourcePath}`)
} else if (changed.length > 0) {
  console.log('Dry run only. Re-run with --write to apply these changes.')
}
