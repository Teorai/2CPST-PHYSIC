import { describe, expect, it } from 'vitest'
import { seedData } from './seed'

describe('seed locale coverage', () => {
  it('keeps a unique question bank with at least 15 questions in every chapter', () => {
    expect(new Set(seedData.questions.map((question) => question.id)).size).toBe(seedData.questions.length)
    for (const chapter of seedData.chapters) {
      expect(seedData.questions.filter((question) => question.chapterId === chapter.id).length).toBeGreaterThanOrEqual(15)
    }
  })

  it('provides translations for all seeded Physique 03 content', () => {
    const missing: string[] = []
    const locales = ['fr', 'en', 'ar'] as const
    const checkMap = (path: string, map: { fr?: string; en?: string; ar?: string } | undefined) => {
      for (const locale of locales) {
        if (!map?.[locale]?.trim()) missing.push(`${path}.${locale}`)
      }
    }

    for (const chapter of seedData.chapters) {
      checkMap(`${chapter.id}.title`, chapter.title)
      checkMap(`${chapter.id}.subtitle`, chapter.subtitle)
      for (const lesson of chapter.lessons) {
        checkMap(`${lesson.id}.title`, lesson.title)
        checkMap(`${lesson.id}.summary`, lesson.summary)
      }
    }
    for (const question of seedData.questions) {
      checkMap(`${question.id}.prompt`, question.prompt)
      checkMap(`${question.id}.explanation`, question.explanation)
      if (question.equationPrompt) checkMap(`${question.id}.equationPrompt`, question.equationPrompt)
      question.choices.forEach((choice, index) => checkMap(`${question.id}.choice${index}`, choice))
      for (const step of question.steps ?? []) {
        checkMap(`${question.id}.${step.id}.prompt`, step.prompt)
        checkMap(`${question.id}.${step.id}.explanation`, step.explanation)
        step.choices.forEach((choice, index) => checkMap(`${question.id}.${step.id}.choice${index}`, choice))
      }
    }

    expect(missing, JSON.stringify(missing, null, 2)).toEqual([])
  })
})
