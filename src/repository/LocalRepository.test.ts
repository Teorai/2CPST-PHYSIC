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
})
