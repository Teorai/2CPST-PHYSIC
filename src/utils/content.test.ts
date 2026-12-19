import { describe, expect, it } from 'vitest'
import katex from 'katex'
import { seedData } from '../data/seed'
import { getProgress, parseLearningData } from './content'
import { normalizePhysicsShorthand } from './mathText'

describe('content helpers', () => {
  it('accepts seeded learning content and requires both collections', () => {
    expect(parseLearningData(JSON.stringify(seedData)).chapters).toHaveLength(5)
    expect(() => parseLearningData('{"chapters":[]}')).toThrow('chapters and questions')
  })

  it('rejects malformed entries and safely bounds progress', () => {
    expect(() => parseLearningData('{"chapters":[{}],"questions":[]}')).toThrow('chapters are invalid')
    expect(getProgress(['a', 'b', 'c'], 2)).toBe(100)
    expect(getProgress([], 0)).toBe(0)
  })

  it('keeps seed IDs unique and chapter references valid', () => {
    const lessonIds = seedData.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => lesson.id))
    const questionIds = seedData.questions.map((question) => question.id)
    const chapterIds = new Set(seedData.chapters.map((chapter) => chapter.id))

    expect(new Set(lessonIds).size).toBe(lessonIds.length)
    expect(new Set(questionIds).size).toBe(questionIds.length)
    expect(seedData.questions.every((question) => chapterIds.has(question.chapterId))).toBe(true)
  })

  it('renders every seeded lesson formula with KaTeX', () => {
    for (const chapter of seedData.chapters) {
      for (const lesson of chapter.lessons) {
        const formula = lesson.formula
        if (!formula) continue
        expect(() => katex.renderToString(normalizePhysicsShorthand(formula), {
          throwOnError: true,
          strict: 'ignore',
          trust: false,
          output: 'htmlAndMathml'
        }), `${chapter.id}/${lesson.id}`).not.toThrow()
      }
    }
  })
})
