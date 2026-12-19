import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Language, LearningData } from '../domain/types'
import type { ModuleId } from '../domain/types'
import { LocalRepository } from '../repository/LocalRepository'
import type { BackgroundMode, ColorTheme } from '../utils/backgroundMode'
import { detectLanguage } from '../utils/i18n'
import { useAuthStore } from './useAuthStore'

const repository = new LocalRepository()

export interface LevelResult {
  stars: number
  bestScorePercent: number
  bestTimeSec: number
  attempts: number
}
interface AppState {
  language: Language
  theme: ColorTheme
  backgroundMode: BackgroundMode
  displayName: string
  points: number
  completedLessons: string[]
  levelResults: Record<string, LevelResult>
  studiedSections: string[]
  learningData: LearningData | null
  currentModuleId: ModuleId
  setLanguage: (language: Language) => void
  setTheme: (theme: ColorTheme) => void
  setBackgroundMode: (mode: BackgroundMode) => void
  setDisplayName: (name: string) => void
  awardPoints: (amount: number) => void
  completeLesson: (id: string) => void
  recordLevelResult: (levelId: string, result: Omit<LevelResult, 'attempts'>) => void
  markSectionStudied: (id: string) => void
  loadData: () => Promise<void>
  replaceData: (data: LearningData) => Promise<void>
  setCurrentModule: (moduleId: ModuleId) => void
}

export const useAppStore = create<AppState>()(persist((set, get) => ({
  language: detectLanguage(),
  theme: 'dark',
  backgroundMode: 'full',
  displayName: 'Élève',
  points: 120,
  completedLessons: [],
  levelResults: {},
  studiedSections: [],
  learningData: null,
  currentModuleId: (localStorage.getItem('physique-2cps:last-module') as ModuleId | null) ?? 'physique_03',
  setLanguage: (language) => set({ language }),
  setTheme: (theme) => set({ theme }),
  setBackgroundMode: (backgroundMode) => set({ backgroundMode }),
  setCurrentModule: (currentModuleId) => {
    set({ currentModuleId })
    localStorage.setItem('physique-2cps:last-module', currentModuleId)
  },
  setDisplayName: (displayName) => set({ displayName: displayName.trim() || 'Élève' }),
  awardPoints: (amount) => {
    const authUser = useAuthStore.getState().user
    if (authUser && !authUser.emailVerified) return
    set((state) => ({ points: state.points + Math.max(0, amount) }))
  },
  completeLesson: (id) => {
    const authUser = useAuthStore.getState().user
    if (authUser && !authUser.emailVerified) return
    if (!get().completedLessons.includes(id)) set((state) => ({ completedLessons: [...state.completedLessons, id] }))
  },
  recordLevelResult: (levelId, result) => {
    set((state) => {
      const prev = state.levelResults[levelId]
      const merged: LevelResult = prev
        ? {
            stars: Math.max(prev.stars, result.stars),
            bestScorePercent: Math.max(prev.bestScorePercent, result.bestScorePercent),
            bestTimeSec: Math.min(prev.bestTimeSec || result.bestTimeSec, result.bestTimeSec),
            attempts: prev.attempts + 1
          }
        : { ...result, attempts: 1 }
      return { levelResults: { ...state.levelResults, [levelId]: merged } }
    })
  },
  markSectionStudied: (id) => {
    const authUser = useAuthStore.getState().user
    if (authUser && !authUser.emailVerified) return
    if (!get().studiedSections.includes(id)) set((state) => ({ studiedSections: [...state.studiedSections, id] }))
  },
  loadData: async () => {
    const learningData = await repository.getLearningData()
    set({ learningData })
  },
  replaceData: async (learningData) => {
    await repository.saveLearningData(learningData)
    set({ learningData })
  }
}), {
  name: 'physique-2cps:app:v1',
  partialize: (state) => ({
    language: state.language, theme: state.theme, backgroundMode: state.backgroundMode,
    displayName: state.displayName, points: state.points,
    completedLessons: state.completedLessons,
    levelResults: state.levelResults,
    studiedSections: state.studiedSections,
    currentModuleId: state.currentModuleId
  })
}))
