import type { Language } from '../domain/types'

export function buildChallengeCard(input: {
  language: Language
  displayName: string
  group: string
  levelTitle: string
  stars: number
  bestTimeSec: number
  siteUrl: string
}): string {
  const minutes = Math.floor(input.bestTimeSec / 60)
  const seconds = input.bestTimeSec % 60
  const time = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  const stars = '★'.repeat(Math.max(0, Math.min(3, input.stars)))
  if (input.language === 'ar') {
    return `تحدّي زميلك في فوج ${input.group}\n${input.displayName} حقق ${stars} في ${input.levelTitle} خلال ${time}\nهل تستطيع تجاوز النتيجة؟ ${input.siteUrl}`
  }
  if (input.language === 'en') {
    return `Challenge a classmate in ${input.group}\n${input.displayName} earned ${stars} on ${input.levelTitle} in ${time}\nCan you beat the score? ${input.siteUrl}`
  }
  return `Challenge un camarade du ${input.group}\n${input.displayName} a obtenu ${stars} sur ${input.levelTitle} en ${time}\nTu peux battre ce score ? ${input.siteUrl}`
}
