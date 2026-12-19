import { describe, expect, it } from 'vitest'
import { recordWrong, shouldGraduate } from './mistakeVault'

describe('Mistake Vault', () => {
  it('increments wrong count and preserves identity', () => {
    const record = recordWrong(undefined, {
      uid: '00000001', moduleId: 'physique_03', chapterId: 'ch1',
      levelId: 'quiz', questionId: 'q1', lastAnswer: 2
    })
    expect(record.wrongCount).toBe(1)
    expect(record.moduleId).toBe('physique_03')
  })

  it('graduates after one correct answer', () => {
    expect(shouldGraduate(false, 1)).toBe(true)
    expect(shouldGraduate(true, 1)).toBe(false)
  })
})
