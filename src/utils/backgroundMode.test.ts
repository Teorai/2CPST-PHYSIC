import { describe, expect, it } from 'vitest'
import { getEffectiveBackgroundMode, isAtomScenePath } from './backgroundMode'

describe('effective background mode', () => {
  it('uses Calm in the quiz without replacing the saved preference', () => {
    expect(getEffectiveBackgroundMode('full', '/quiz')).toBe('calm')
    expect(getEffectiveBackgroundMode('off', '/quiz')).toBe('calm')
  })

  it('uses Calm in module-scoped quiz routes (Focus Mode)', () => {
    expect(getEffectiveBackgroundMode('full', '/m/physique_03/quiz')).toBe('calm')
    expect(getEffectiveBackgroundMode('full', '/m/physique_03/quiz/')).toBe('calm')
  })

  it('restores the selected mode outside the quiz', () => {
    expect(getEffectiveBackgroundMode('full', '/road')).toBe('full')
    expect(getEffectiveBackgroundMode('off', '/profile')).toBe('off')
  })
})

describe('atom scene paths', () => {
  it('allows the atom only on the loading page and module chooser', () => {
    expect(isAtomScenePath('/')).toBe(true)
    expect(isAtomScenePath('/gateway')).toBe(true)
    expect(isAtomScenePath('/m/physique_03/road')).toBe(false)
    expect(isAtomScenePath('/login')).toBe(false)
  })
})
