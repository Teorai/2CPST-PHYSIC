import { describe, expect, it } from 'vitest'
import { isPureLatex, normalizePhysicsShorthand, parseMathText } from './mathText'

describe('parseMathText', () => {
  it('splits mixed text and inline math without losing the text', () => {
    expect(parseMathText('Période : $T=2\\pi/\\omega_0$ secondes')).toEqual([
      { kind: 'text', value: 'Période : ' },
      { kind: 'math', value: 'T=2\\pi/\\omega_0', display: false },
      { kind: 'text', value: ' secondes' }
    ])
  })

  it('recognizes all inline and display delimiter forms', () => {
    expect(parseMathText('\\(x=1\\) $$y=2$$ \\[z=3\\]')).toEqual([
      { kind: 'math', value: 'x=1', display: false },
      { kind: 'text', value: ' ' },
      { kind: 'math', value: 'y=2', display: true },
      { kind: 'text', value: ' ' },
      { kind: 'math', value: 'z=3', display: true }
    ])
  })

  it('auto-detects pure LaTeX but leaves ordinary prose alone', () => {
    expect(isPureLatex('\\ddot q+\\omega_0^2q=0')).toBe(true)
    expect(parseMathText('\\ddot q+\\omega_0^2q=0')).toEqual([
      { kind: 'math', value: '\\ddot q+\\omega_0^2q=0', display: false }
    ])
    expect(parseMathText('Comparer δ à ω₀ détermine le régime.')).toEqual([
      { kind: 'text', value: 'Comparer δ à ω₀ détermine le régime.' }
    ])
  })

  it('keeps malformed delimited input as a math token without throwing', () => {
    expect(parseMathText('$\\frac{1}{2$')).toEqual([
      { kind: 'math', value: '\\frac{1}{2', display: false }
    ])
  })

  it('braces physics shorthand and separates omega from adjacent variables', () => {
    expect(normalizePhysicsShorthand('\\ddot q+\\dot \\theta+\\omega_0^2q'))
      .toBe('\\ddot{q}+\\dot{\\theta}+\\omega_0^2 q')
  })
})
