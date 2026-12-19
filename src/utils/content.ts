import type { LearningData } from '../domain/types'
import { migrateLearningLanguageMaps } from './i18n'

export function parseLearningData(json: string): LearningData {
  const parsed: unknown = JSON.parse(json)
  if (!parsed || typeof parsed !== 'object') throw new Error('Invalid content file.')
  const candidate = parsed as Partial<LearningData>
  if (!Array.isArray(candidate.chapters) || !Array.isArray(candidate.questions)) {
    throw new Error('Content must include chapters and questions arrays.')
  }
  if (!candidate.chapters.every((chapter) => chapter && typeof chapter.id === 'string' && Array.isArray(chapter.lessons))) {
    throw new Error('One or more chapters are invalid.')
  }
  if (!candidate.questions.every((question) => question && typeof question.id === 'string' && Number.isInteger(question.answer))) {
    throw new Error('One or more questions are invalid.')
  }
  return migrateLearningLanguageMaps(candidate as unknown as LearningData)
}

export function getProgress(completed: string[], total: number): number {
  return total <= 0 ? 0 : Math.min(100, Math.round((completed.length / total) * 100))
}
