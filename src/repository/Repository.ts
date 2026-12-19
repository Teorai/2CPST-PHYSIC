import type { LearningData } from '../domain/types'

export interface Repository {
  getLearningData(): Promise<LearningData>
  saveLearningData(data: LearningData): Promise<void>
}
