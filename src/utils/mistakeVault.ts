export interface MistakeRecord {
  uid: string
  moduleId: 'physique_03' | 'physique_04'
  chapterId: string
  levelId: string
  questionId: string
  wrongCount: number
  lastWrongAt: number
  lastAnswer: unknown
}

export function recordWrong(mistake: MistakeRecord | undefined, update: Omit<MistakeRecord, 'wrongCount' | 'lastWrongAt'>): MistakeRecord {
  return {
    ...update,
    wrongCount: (mistake?.wrongCount ?? 0) + 1,
    lastWrongAt: Date.now()
  }
}

export function shouldGraduate(wrongAgain: boolean, configuredRequiredCorrect = 1): boolean {
  return configuredRequiredCorrect >= 1 && !wrongAgain
}
