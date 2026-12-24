import { describe, expect, it } from 'vitest'
import { calculateLevelXp, XP_CONFIG } from './xp'

describe('XP calculation', () => {
  it('awards star rewards plus first completion', () => {
    expect(calculateLevelXp(0, 1, true)).toBe(10 + XP_CONFIG.firstCompletionBonus)
  })

  it('does not fully re-award replayed levels', () => {
    expect(calculateLevelXp(2, 2, false)).toBe(0)
  })

  it('awards positive XP for a completed Focus session', () => {
    expect(calculateLevelXp(0, 2, true)).toBeGreaterThan(0)
  })

  it('awards only the improvement when stars increase', () => {
    expect(calculateLevelXp(1, 3, false)).toBe(50 - 10)
  })

  it('adds the boss bonus on first improvement', () => {
    expect(calculateLevelXp(0, 3, true, true)).toBe(50 + 20 + 75)
  })
})
