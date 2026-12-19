import type { Language, LanguageMap } from '../domain/types'

export const languages: readonly Language[] = ['ar', 'fr', 'en']

export function detectLanguage(): Language {
  const value = navigator.language.toLowerCase()
  if (value.startsWith('ar')) return 'ar'
  if (value.startsWith('en')) return 'en'
  return 'fr'
}

export function localizedText(map: LanguageMap | undefined, language: Language): string {
  if (!map) return ''
  const chain: Language[] = language === 'en' ? ['en', 'fr', 'ar'] : [language, 'fr', 'en', 'ar']
  for (const key of chain) {
    const value = map[key]?.trim()
    if (value) return value
  }
  return ''
}

export function migrateLanguageMap(value: unknown): LanguageMap {
  if (!value || typeof value !== 'object') return {}
  const candidate = value as Record<string, unknown>
  const map: LanguageMap = {}
  for (const language of ['fr', 'ar', 'en'] as const) {
    if (typeof candidate[language] === 'string' && candidate[language].trim()) {
      map[language] = candidate[language]
    } else if (typeof candidate[`${language.toUpperCase()}FR`] === 'string') {
      map.fr = candidate[`${language.toUpperCase()}FR`] as string
    } else if (typeof candidate[`${language.toUpperCase()}AR`] === 'string') {
      map.ar = candidate[`${language.toUpperCase()}AR`] as string
    }
  }
  if (!map.en) map.en = map.fr || map.ar || ''
  return map
}

export function migrateLearningLanguageMaps<T extends { chapters: unknown[]; questions: unknown[] }>(data: T): T {
  const migrateMap = (value: unknown) => migrateLanguageMap(value)
  const chapters = (data.chapters as Array<Record<string, unknown>>).map((chapter) => ({
    ...chapter,
    moduleId: typeof chapter.moduleId === 'string' ? chapter.moduleId : 'physique_03',
    reviewedEN: chapter.reviewedEN === true,
    title: migrateMap(chapter.title),
    subtitle: migrateMap(chapter.subtitle),
    lessons: Array.isArray(chapter.lessons)
      ? (chapter.lessons as Array<Record<string, unknown>>).map((lesson) => ({
          ...lesson,
          moduleId: typeof lesson.moduleId === 'string' ? lesson.moduleId : 'physique_03',
          title: migrateMap(lesson.title),
          summary: migrateMap(lesson.summary),
          reviewedEN: lesson.reviewedEN === true
        }))
      : []
  }))
  const questions = (data.questions as Array<Record<string, unknown>>).map((question) => ({
    ...question,
    moduleId: typeof question.moduleId === 'string' ? question.moduleId : 'physique_03',
    reviewedEN: question.reviewedEN === true,
    prompt: migrateMap(question.prompt),
    explanation: migrateMap(question.explanation),
    choices: Array.isArray(question.choices)
      ? (question.choices as unknown[]).map((choice) => migrateMap(choice))
      : [],
    steps: Array.isArray(question.steps)
      ? (question.steps as Array<Record<string, unknown>>).map((step) => ({
          ...step,
          prompt: migrateMap(step.prompt),
          explanation: migrateMap(step.explanation),
          choices: Array.isArray(step.choices) ? (step.choices as unknown[]).map((choice) => migrateMap(choice)) : []
        }))
      : question.steps
  }))
  const levels = Array.isArray((data as unknown as { levels?: unknown }).levels)
    ? ((data as unknown as { levels: Array<Record<string, unknown>> }).levels).map((level) => ({
        ...level,
        moduleId: typeof level.moduleId === 'string' ? level.moduleId : 'physique_03',
        title: migrateMap(level.title)
      }))
    : (data as unknown as { levels?: unknown }).levels
  return { ...data, chapters, questions, levels } as T
}

