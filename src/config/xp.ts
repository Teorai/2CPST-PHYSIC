export const XP_CONFIG = {
  quizByStars: { 1: 10, 2: 25, 3: 50 } as const,
  firstCompletionBonus: 20,
  bossBonus: 75,
  lessonResourceBonus: 15,
  minimumResourceSeconds: 20,
  minimumResourceScrollDepth: 0.6,
  leaderboardMinimumXp: 1,
  leaderboardCacheSeconds: 45,
  maxXpPerLevel: 50,
  maxStarsPerLevel: 3
}

export function calculateLevelXp(previousStars: number, stars: number, firstCompletion: boolean, boss = false): number {
  const safePrevious = Math.min(XP_CONFIG.maxStarsPerLevel, Math.max(0, previousStars))
  const safeStars = Math.min(XP_CONFIG.maxStarsPerLevel, Math.max(0, stars))
  if (safeStars <= safePrevious) return 0
  const rewardForStars = (stars: number) => stars <= 0 ? 0 : XP_CONFIG.quizByStars[stars as 1 | 2 | 3]
  const improvement = rewardForStars(safeStars) - rewardForStars(safePrevious)
  const firstBonus = firstCompletion ? XP_CONFIG.firstCompletionBonus : 0
  const bossBonus = boss ? XP_CONFIG.bossBonus : 0
  return Math.max(0, improvement + firstBonus + bossBonus)
}
