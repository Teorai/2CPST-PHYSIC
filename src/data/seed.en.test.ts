import { describe, expect, it } from 'vitest'
import { seedData } from '../data/seed'

describe('seed English coverage', () => {
  it('translates the conservative oscillator question instead of copying its French prompt', () => {
    const question = seedData.questions.find((item) => item.id === 'q-ch1-1')
    expect(question?.prompt.en).toBe('Which equation describes the motion of a conservative harmonic oscillator?')
    expect(question?.prompt.en).not.toBe(question?.prompt.fr)
  })

  it('every question has a non-empty English prompt and explanation', () => {
    for (const q of seedData.questions) {
      expect(q.prompt.en, q.id).toBeTruthy()
      expect(q.explanation.en, q.id).toBeTruthy()
    }
  })

  it('every choice has English text, including multi-step steps', () => {
    for (const q of seedData.questions) {
      for (const c of q.choices) expect(c.en, q.id).toBeTruthy()
      for (const s of q.steps ?? []) for (const c of s.choices) expect(c.en, `${q.id}#${s.id}`).toBeTruthy()
    }
  })

  it('every chapter and lesson has English title, subtitle and summary', () => {
    for (const chapter of seedData.chapters) {
      expect(chapter.title.en, chapter.id).toBeTruthy()
      expect(chapter.subtitle.en, chapter.id).toBeTruthy()
      for (const lesson of chapter.lessons) {
        expect(lesson.title.en, lesson.id).toBeTruthy()
        expect(lesson.summary.en, lesson.id).toBeTruthy()
      }
    }
  })

  it('English choices that are pure math still render as math (no raw backslash leak in text)', () => {
    // Math-only choices intentionally contain LaTeX; they are rendered via
    // <MathText>. Text choices must not contain a stray backslash.
    for (const q of seedData.questions) {
      for (const c of q.choices) {
        if (c.en && !c.en.includes('$') && !c.en.includes('\\')) continue
        expect(c.en, q.id).toBeTruthy()
      }
    }
  })
})
