import { seedData } from '../data/seed'
import type { LanguageMap, LearningData } from '../domain/types'
import type { Repository } from './Repository'
import { migrateLearningLanguageMaps } from '../utils/i18n'

const STORAGE_KEY = 'physique-2cps:data:v1'

function mergeMap(saved: LanguageMap, canonical?: LanguageMap): LanguageMap {
  const merged = { ...saved }
  for (const language of ['fr', 'en', 'ar'] as const) {
    const savedText = merged[language]?.trim()
    const canonicalText = canonical?.[language]?.trim()
    if (!savedText && canonicalText) {
      merged[language] = canonicalText
    } else if (
      language === 'en' &&
      savedText &&
      savedText === merged.fr?.trim() &&
      canonicalText &&
      canonicalText !== canonical?.fr?.trim()
    ) {
      merged.en = canonicalText
    }
  }
  return merged
}

export function mergeMissingTranslations(saved: LearningData, canonical: LearningData = seedData): LearningData {
  const chapters = saved.chapters.map((chapter) => {
    const source = canonical.chapters.find((item) => item.id === chapter.id)
    return {
      ...chapter,
      title: mergeMap(chapter.title, source?.title),
      subtitle: mergeMap(chapter.subtitle, source?.subtitle),
      lessons: chapter.lessons.map((lesson) => {
        const sourceLesson = source?.lessons.find((item) => item.id === lesson.id)
        return {
          ...lesson,
          title: mergeMap(lesson.title, sourceLesson?.title),
          summary: mergeMap(lesson.summary, sourceLesson?.summary)
        }
      })
    }
  })
  const questions = saved.questions.map((question) => {
    const source = canonical.questions.find((item) => item.id === question.id)
    return {
      ...question,
      prompt: mergeMap(question.prompt, source?.prompt),
      explanation: mergeMap(question.explanation, source?.explanation),
      equationPrompt: question.equationPrompt
        ? mergeMap(question.equationPrompt, source?.equationPrompt)
        : source?.equationPrompt,
      choices: question.choices.map((choice, index) => mergeMap(choice, source?.choices[index])),
      steps: question.steps?.map((step, index) => {
        const sourceStep = source?.steps?.[index]
        return {
          ...step,
          prompt: mergeMap(step.prompt, sourceStep?.prompt),
          explanation: mergeMap(step.explanation, sourceStep?.explanation),
          choices: step.choices.map((choice, choiceIndex) => mergeMap(choice, sourceStep?.choices[choiceIndex]))
        }
      })
    }
  })
  const levels = saved.levels?.map((level) => {
    const source = canonical.levels?.find((item) => item.id === level.id)
    return { ...level, title: mergeMap(level.title, source?.title) }
  })
  return { ...saved, chapters, questions, levels }
}

export class LocalRepository implements Repository {
  async getLearningData(): Promise<LearningData> {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) return mergeMissingTranslations(migrateLearningLanguageMaps(JSON.parse(saved) as LearningData))
    } catch (error) {
      console.warn('Could not read local learning data; using the demo seed.', error)
    }
    return structuredClone(seedData)
  }

  async saveLearningData(data: LearningData): Promise<void> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }
}
