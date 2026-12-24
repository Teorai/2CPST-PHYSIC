import { describe, expect, it } from 'vitest'
import { seedData } from '../data/seed'
import { mergeMissingTranslations } from './LocalRepository'

describe('mergeMissingTranslations', () => {
  it('fills legacy saved content with canonical translations without replacing saved language text', () => {
    const saved = structuredClone(seedData)
    saved.questions[0].prompt = { fr: 'Question personnalisée', ar: saved.questions[0].prompt.ar }
    saved.questions[0].choices[0] = { fr: 'Réponse personnalisée' }

    const merged = mergeMissingTranslations(saved)

    expect(merged.questions[0].prompt.fr).toBe('Question personnalisée')
    expect(merged.questions[0].prompt.en).toBe(seedData.questions[0].prompt.en)
    expect(merged.questions[0].choices[0].en).toBe(seedData.questions[0].choices[0].en)
  })

  it('replaces a legacy French-to-English fallback with the canonical English translation', () => {
    const saved = structuredClone(seedData)
    const question = saved.questions.find((item) => item.id === 'q-ch1-1')
    const canonical = seedData.questions.find((item) => item.id === 'q-ch1-1')
    if (!question || !canonical) throw new Error('Expected q-ch1-1 in the seed bank')
    question.prompt.en = question.prompt.fr!
    question.explanation.en = question.explanation.fr!

    const merged = mergeMissingTranslations(saved)
    const migrated = merged.questions.find((item) => item.id === question.id)

    expect(migrated?.prompt.en).toBe(canonical.prompt.en)
    expect(migrated?.prompt.en).not.toBe(migrated?.prompt.fr)
    expect(migrated?.explanation.en).toBe(canonical.explanation.en)
  })
})
