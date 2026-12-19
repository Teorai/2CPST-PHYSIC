import { useMemo } from 'react'
import katex from 'katex'
import type { CSSProperties } from 'react'
import { normalizePhysicsShorthand, parseMathText } from '../utils/mathText'

const KATEX_MACROS = {
  '\\om': '\\omega_0',
  '\\Ec': '\\mathcal{E}_c',
  '\\Ep': '\\mathcal{E}_p'
}

const KATEX_OPTIONS = {
  throwOnError: false,
  strict: 'ignore' as const,
  trust: false,
  output: 'htmlAndMathml' as const,
  errorColor: '#b42318',
  macros: KATEX_MACROS
}

const MATH_ISOLATION_STYLE: CSSProperties = {
  direction: 'ltr',
  unicodeBidi: 'isolate'
}

const GREEK_SPEECH: Record<string, string> = {
  'α': 'alpha',
  'β': 'beta',
  'γ': 'gamma',
  'δ': 'delta',
  'ε': 'epsilon',
  'θ': 'theta',
  'λ': 'lambda',
  'μ': 'mu',
  'π': 'pi',
  'ρ': 'rho',
  'σ': 'sigma',
  'φ': 'phi',
  'ω': 'omega',
  'Δ': 'delta',
  'Ω': 'omega'
}

function speakMathNode(node: Element): string {
  const children = Array.from(node.children)
  const childLabels = () => children.map(speakMathNode).filter(Boolean)

  switch (node.localName) {
    case 'annotation':
      return ''
    case 'mi':
    case 'mn':
    case 'mtext':
      return node.textContent?.trim().replace(/[α-ωΑ-Ω]/g, (symbol) => GREEK_SPEECH[symbol] ?? symbol) ?? ''
    case 'mo': {
      const operator = node.textContent?.trim() ?? ''
      const operators: Record<string, string> = {
        '+': 'plus',
        '=': 'equals',
        '-': 'minus',
        '−': 'minus',
        '·': 'times',
        '×': 'times',
        '/': 'divided by'
      }
      return operators[operator] ?? operator
    }
    case 'mfrac':
      return `fraction ${childLabels()[0] ?? ''} over ${childLabels()[1] ?? ''}`
    case 'msup':
      return `${childLabels()[0] ?? ''} to the power of ${childLabels()[1] ?? ''}`
    case 'msub':
      return `${childLabels()[0] ?? ''} subscript ${childLabels()[1] ?? ''}`
    case 'msubsup':
      return `${childLabels()[0] ?? ''} subscript ${childLabels()[1] ?? ''} to the power of ${childLabels()[2] ?? ''}`
    case 'msqrt':
      return `square root of ${childLabels().join(' ')}`
    case 'mroot':
      return `${childLabels()[1] ?? ''} root of ${childLabels()[0] ?? ''}`
    case 'mover': {
      const base = childLabels()[0] ?? ''
      const accent = children[1]?.textContent ?? ''
      if (accent.includes('¨')) return `${base} double dot`
      if (accent.includes('˙')) return `${base} dot`
      return `${base} with accent`
    }
    default:
      return childLabels().join(' ')
  }
}

function latexSpeechFallback(source: string): string {
  return normalizePhysicsShorthand(source)
    .replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, 'fraction $1 over $2')
    .replace(/\\ddot\s*\{([^{}]+)\}/g, '$1 double dot')
    .replace(/\\dot\s*\{([^{}]+)\}/g, '$1 dot')
    .replace(/\\omega_\{?(\d+)\}?/g, 'omega subscript $1')
    .replace(/\\(alpha|beta|gamma|delta|epsilon|theta|lambda|mu|pi|rho|sigma|phi|omega)/g, '$1')
    .replace(/\\(?:left|right|qquad|quad|,|;|!)/g, ' ')
    .replace(/\\[A-Za-z]+/g, ' ')
    .replace(/[{}]/g, ' ')
    .replace(/\^\{?(\d+)\}?/g, ' to the power of $1')
    .replace(/_/g, ' subscript ')
    .replace(/[α-ωΑ-Ω]/g, (symbol) => GREEK_SPEECH[symbol] ?? symbol)
    .replace(/\s+/g, ' ')
    .trim()
}

function mathLabelFromOutput(html: string, source: string): string {
  const mathML = html.match(/<math\b[\s\S]*?<\/math>/i)?.[0]
  if (mathML && typeof DOMParser !== 'undefined') {
    const parsed = new DOMParser().parseFromString(mathML, 'text/html')
    const math = parsed.querySelector('math')
    if (math) {
      const label = speakMathNode(math).replace(/\s+/g, ' ').trim()
      if (label) return label
    }
  }
  return latexSpeechFallback(source)
}

function MathNode({ source, display, displayStyle }: { source: string; display: boolean; displayStyle: boolean }) {
  const normalized = normalizePhysicsShorthand(source)
  const rendered = useMemo(() => {
    const mathSource = displayStyle ? `\\displaystyle ${normalized}` : normalized
    try {
      const html = katex.renderToString(mathSource, { ...KATEX_OPTIONS, displayMode: display })
      if (html.includes('katex-error')) return { error: true, html: '', label: latexSpeechFallback(source) }
      return { error: false, html, label: mathLabelFromOutput(html, source) }
    } catch {
      return { error: true, html: '', label: latexSpeechFallback(source) }
    }
  }, [display, displayStyle, normalized, source])

  const className = `math-text-node${display ? ' math-text-display' : ''}${rendered.error ? ' math-text-error' : ''}`
  return (
    <span
      className={className}
      dir="ltr"
      style={MATH_ISOLATION_STYLE}
      role="img"
      aria-label={rendered.label || source}
      dangerouslySetInnerHTML={rendered.error ? undefined : { __html: rendered.html }}
    >
      {rendered.error ? source : undefined}
    </span>
  )
}

export interface MathTextProps {
  text: string
  className?: string
  displayStyle?: boolean
}

export function MathText({ text, className = '', displayStyle = false }: MathTextProps) {
  const parts = useMemo(() => parseMathText(text), [text])
  return (
    <span className={`math-text${className ? ` ${className}` : ''}`}>
      {parts.map((part, index) => part.kind === 'math'
        ? <MathNode key={`math-${index}`} source={part.value} display={part.display} displayStyle={displayStyle} />
        : <span className="math-text-plain" key={`text-${index}`}>{part.value}</span>)}
    </span>
  )
}
