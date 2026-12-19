import { describe, expect, it } from 'vitest'
import { isEnshEmail, isValidMatricule, normalizeEmail } from './identity'

describe('ENSH identity validation', () => {
  it('accepts ENSH family.name addresses and normalizes them', () => {
    expect(isEnshEmail('  TEST.USER@ENSH.DZ  ')).toBe(true)
    expect(normalizeEmail('  TEST.USER@ENSH.DZ  ')).toBe('test.user@ensh.dz')
  })

  it('rejects look-alike and subdomain emails', () => {
    expect(isEnshEmail('test.user@ensh.dz.evil.com')).toBe(false)
    expect(isEnshEmail('test.user@xensh.dz')).toBe(false)
  })

  it('stores matricules as exactly eight digits', () => {
    expect(isValidMatricule('00000001')).toBe(true)
    expect(isValidMatricule('39161315')).toBe(true)
    expect(isValidMatricule('123')).toBe(false)
  })
})
