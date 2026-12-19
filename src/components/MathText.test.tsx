import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MathText } from './MathText'

const harmonicOptions = [
  '\\ddot q+\\omega_0^2q=0',
  '\\ddot q+2\\delta\\dot q=F(t)',
  '\\dot q=\\omega_0q',
  '\\ddot q-\\omega_0^2q=0'
]

describe('MathText', () => {
  it('renders the four seeded equations as accessible KaTeX, not raw commands', () => {
    for (const text of harmonicOptions) {
      const markup = renderToStaticMarkup(createElement(MathText, { text, displayStyle: true }))

      expect(markup).toContain('katex-mathml')
      expect(markup).toContain('katex-html')
      expect(markup).not.toContain('math-text-error')
      expect(markup).toContain('aria-label=')
      expect(markup).not.toMatch(/aria-label="[^"]*\\/i)
    }
  })

  it('falls back to raw monospace text for malformed formulas', () => {
    const markup = renderToStaticMarkup(createElement(MathText, { text: '$\\frac{1}{2$' }))

    expect(markup).toContain('math-text-error')
    expect(markup).toContain('\\frac')
    expect(markup).not.toContain('katex-html')
  })

  it('isolates inline formulas left-to-right inside Arabic text', () => {
    const markup = renderToStaticMarkup(createElement(MathText, { text: 'قبل \\(\\omega_0=1\\) بعد،' }))

    expect(markup.indexOf('قبل')).toBeLessThan(markup.indexOf('math-text-node'))
    expect(markup.indexOf('math-text-node')).toBeLessThan(markup.indexOf('بعد'))
    expect(markup).toContain('dir="ltr"')
    expect(markup).toContain('unicode-bidi:isolate')
  })
})
