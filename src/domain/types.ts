export type Language = 'fr' | 'ar' | 'en'

export type LanguageMap = Partial<Record<Language, string>>
export type ModuleId = 'physique_03' | 'physique_04'

export interface Chapter {
  id: string
  moduleId?: ModuleId
  title: LanguageMap
  subtitle: LanguageMap
  icon: string
  lessons: Lesson[]
  needsReview: boolean
  reviewedEN?: boolean
}

export interface Lesson {
  id: string
  moduleId?: ModuleId
  title: LanguageMap
  summary: LanguageMap
  formula?: string
  reviewedEN?: boolean
}

export type QuestionType = 'choice' | 'true_false' | 'equation_builder' | 'multi_step'

export interface QuestionStep {
  id: string
  prompt: LanguageMap
  choices: LanguageMap[]
  answer: number
  explanation: LanguageMap
}

export interface Question {
  id: string
  moduleId?: ModuleId
  prompt: LanguageMap
  choices: LanguageMap[]
  answer: number
  explanation: LanguageMap
  chapterId: string
  needsReview: boolean
  reviewedEN?: boolean
  type?: QuestionType
  equationPrompt?: LanguageMap
  chipPool?: string[]
  acceptedAnswers?: string[]
  distractors?: string[]
  diagramId?: string
  /** Sub-questions for multi_step (EMD-style) items; scored step by step. */
  steps?: QuestionStep[]
}

export type LevelKind = 'concept' | 'practice' | 'boss'

export interface Level {
  id: string
  moduleId: ModuleId
  chapterId: string
  kind: LevelKind
  title: LanguageMap
  questionIds: string[]
  /** Seconds allowed for the 3rd star (score 100% within this time). */
  targetTimeSec: number
  /** Minimum chapter stars required to unlock a boss level. */
  requiredStars?: number
  sourceResourceId?: string
  needsReview?: boolean
}

export interface LearningData {
  chapters: Chapter[]
  questions: Question[]
  levels?: Level[]
}
