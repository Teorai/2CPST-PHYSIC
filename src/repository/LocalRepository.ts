import { seedData } from '../data/seed'
import type { LearningData } from '../domain/types'
import type { Repository } from './Repository'
import { migrateLearningLanguageMaps } from '../utils/i18n'

const STORAGE_KEY = 'physique-2cps:data:v1'

export class LocalRepository implements Repository {
  async getLearningData(): Promise<LearningData> {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) return migrateLearningLanguageMaps(JSON.parse(saved) as LearningData)
    } catch (error) {
      console.warn('Could not read local learning data; using the demo seed.', error)
    }
    return structuredClone(seedData)
  }

  async saveLearningData(data: LearningData): Promise<void> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }
}
