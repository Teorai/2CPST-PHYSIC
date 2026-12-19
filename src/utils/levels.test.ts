import { describe, expect, it } from 'vitest'
import { bossRequiredStars, buildLevels, displayOrder, starsForScore } from './levels'
import { seedData } from '../data/seed'

describe('starsForScore', () => {
  it('awards 1 star at 60%, 2 at 80%', () => {
    expect(starsForScore(59, 10, 100)).toBe(0)
    expect(starsForScore(60, 10, 100)).toBe(1)
    expect(starsForScore(79, 10, 100)).toBe(1)
    expect(starsForScore(80, 10, 100)).toBe(2)
  })

  it('awards 3 stars only at 100% within the target time', () => {
    expect(starsForScore(100, 100, 100)).toBe(3)
    expect(starsForScore(100, 101, 100)).toBe(2)
    expect(starsForScore(99, 10, 100)).toBe(2)
  })
})

describe('boss gating', () => {
  it('requires about 65% of chapter stars', () => {
    expect(bossRequiredStars(10)).toBe(7)
    expect(bossRequiredStars(20)).toBe(13)
    expect(bossRequiredStars(3)).toBe(2)
  })
})

describe('buildLevels from seed', () => {
  it('creates concept, practice and boss levels for every chapter', () => {
    const levels = buildLevels(seedData)
    for (const chapter of seedData.chapters) {
      const own = levels.filter((l) => l.chapterId === chapter.id)
      expect(own.some((l) => l.kind === 'concept')).toBe(true)
      expect(own.some((l) => l.kind === 'boss')).toBe(true)
      expect(own.filter((l) => l.kind === 'boss')[0].requiredStars).toBeGreaterThan(0)
    }
  })

  it('every level question id exists', () => {
    const ids = new Set(seedData.questions.map((q) => q.id))
    for (const level of buildLevels(seedData)) {
      for (const qid of level.questionIds) expect(ids.has(qid)).toBe(true)
    }
  })

  it('boss levels use equation-builder or multi-step items where available', () => {
    const byId = new Map(seedData.questions.map((q) => [q.id, q]))
    const ch1Boss = buildLevels(seedData).find((l) => l.id === 'level-ch1-boss')
    expect(ch1Boss?.questionIds.length).toBeGreaterThan(0)
    expect(ch1Boss?.questionIds.every((id) => byId.get(id)?.type === 'equation_builder')).toBe(true)
    const ch2Boss = buildLevels(seedData).find((l) => l.id === 'level-ch2-boss')
    expect(ch2Boss?.questionIds.some((id) => byId.get(id)?.type === 'multi_step')).toBe(true)
  })
})

describe('displayOrder', () => {
  it('is a permutation and deterministic per question id', () => {
    const a = displayOrder('q-ch1-1', 4)
    const b = displayOrder('q-ch1-1', 4)
    expect(a).toEqual(b)
    expect([...a].sort()).toEqual([0, 1, 2, 3])
  })

  it('does not always put the correct answer first', () => {
    const positions = new Set<string>()
    for (let n = 1; n <= 20; n += 1) {
      const order = displayOrder(`q-ch1-${n}`, 4)
      positions.add(String(order.indexOf(0)))
    }
    expect(positions.size).toBeGreaterThan(1)
  })
})
