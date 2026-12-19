import { describe, expect, it } from 'vitest'
import { normalizeSignedTerms, validateEquationBuilder } from './equationBuilder'

describe('Equation Builder normalization', () => {
  it('accepts commutative term ordering', () => {
    expect(validateEquationBuilder('½kx²+½mẋ²', ['½ m ẋ²+½ k x²']).correct).toBe(true)
  })

  it('detects wrong coefficients and signs', () => {
    const result = validateEquationBuilder('2k x²', ['½ k x²'])
    expect(result.correct).toBe(false)
    expect(result.extra.length).toBeGreaterThan(0)
  })

  it('normalizes signed terms independently of order', () => {
    expect(normalizeSignedTerms('½ m ẋ²+½ k x²')).toEqual(normalizeSignedTerms('½ k x²+½ m ẋ²'))
  })

  it('supports accepted alternatives', () => {
    expect(validateEquationBuilder('m g l cos θ', ['mgl(1-cosθ)', 'm g l cos θ']).correct).toBe(true)
  })
})
