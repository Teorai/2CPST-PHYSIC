import type { LanguageMap, LearningData, Level } from '../domain/types'

/** Star thresholds: 1 star >= 60%, 2 stars >= 80%, 3 stars = 100% within target time. */
export function starsForScore(scorePercent: number, timeSec: number, targetTimeSec: number): number {
  if (scorePercent >= 100) return timeSec <= Math.max(1, targetTimeSec) ? 3 : 2
  if (scorePercent >= 80) return 2
  if (scorePercent >= 60) return 1
  return 0
}

/** Boss gate: about 65% of the chapter's available stars (2 per non-boss level question set). */
export function bossRequiredStars(availableStars: number): number {
  return Math.ceil(availableStars * 0.65)
}

const TITLES: Record<string, { concept: LanguageMap; practice: LanguageMap; boss: LanguageMap }> = {
  ch1: {
    concept: { fr: 'Concepts — oscillations libres', ar: 'المفاهيم — التذبذبات الحرة', en: 'Concepts — free oscillations' },
    practice: { fr: 'Entraînement — Lagrange et énergies', ar: 'التدريب — لاغرانج والطاقات', en: 'Practice — Lagrange and energies' },
    boss: { fr: 'Boss EMD — Énergies et équation de Lagrange', ar: 'تحدي الامتحان — الطاقات ومعادلة لاغرانج', en: 'EMD Boss — Energies and Lagrange equation' }
  },
  ch2: {
    concept: { fr: 'Concepts — régimes amortis', ar: 'المفاهيم — أنظمة الخمود', en: 'Concepts — damping regimes' },
    practice: { fr: 'Entraînement — amortissement visqueux', ar: 'التدريب — الخمود اللزج', en: 'Practice — viscous damping' },
    boss: { fr: 'Boss EMD — Rattrapage 2024 (tige + masses)', ar: 'تحدي الامتحان — استدراك 2024 (قضيب + كتلتان)', en: 'EMD Boss — 2024 resit (rod + two masses)' }
  },
  ch3: {
    concept: { fr: 'Concepts — oscillations forcées', ar: 'المفاهيم — التذبذبات القسرية', en: 'Concepts — forced oscillations' },
    practice: { fr: 'Entraînement — résonance et impédance', ar: 'التدريب — الرنين والممانعة', en: 'Practice — resonance and impedance' },
    boss: { fr: 'Boss EMD — Forcé amorti, résonance', ar: 'تحدي الامتحان — قسري مخمد ورنين', en: 'EMD Boss — Damped forced response' }
  },
  ch4: {
    concept: { fr: 'Concepts — systèmes couplés', ar: 'المفاهيم — الأنظمة المقترنة', en: 'Concepts — coupled systems' },
    practice: { fr: 'Entraînement — modes propres', ar: 'التدريب — الأوضاع الذاتية', en: 'Practice — normal modes' },
    boss: { fr: 'Boss EMD — Deux DDL couplés', ar: 'تحدي الامتحان — درجتا حرية مقترنتان', en: 'EMD Boss — Coupled 2-DOF system' }
  },
  ch5: {
    concept: { fr: 'Concepts — ondes sur corde', ar: 'المفاهيم — الموجات على وتر', en: 'Concepts — waves on a string' },
    practice: { fr: 'Entraînement — réflexion et impédance', ar: 'التدريب — الانعكاس والممانعة', en: 'Practice — reflection and impedance' },
    boss: { fr: 'Boss EMD — Corde terminée, coefficient R', ar: 'تحدي الامتحان — وتر منتهٍ ومعامل الانعكاس', en: 'EMD Boss — Terminated string, reflection coefficient' }
  }
}

function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size))
  return out
}

/**
 * Derives levels from questions when the content file does not declare any:
 * concept level (first questions of the chapter), practice level(s), and one
 * boss level built from equation-builder / multi-step items (falling back to
 * the chapter's last questions). Keeps existing question ids stable.
 */
export function buildLevels(data: LearningData): Level[] {
  if (data.levels && data.levels.length > 0) return data.levels
  const levels: Level[] = []
  for (const chapter of data.chapters) {
    const qs = data.questions.filter((q) => q.chapterId === chapter.id && (!q.moduleId || q.moduleId === 'physique_03'))
    if (qs.length === 0) continue
    const special = qs.filter((q) => q.type === 'equation_builder' || q.type === 'multi_step')
    const standard = qs.filter((q) => q.type !== 'equation_builder' && q.type !== 'multi_step')
    const titles = TITLES[chapter.id] ?? TITLES.ch1
    const conceptQs = standard.slice(0, 4)
    const rest = standard.slice(4)
    if (conceptQs.length) {
      levels.push({
        id: `level-${chapter.id}-concept`, moduleId: 'physique_03', chapterId: chapter.id, kind: 'concept',
        title: titles.concept, questionIds: conceptQs.map((q) => q.id),
        targetTimeSec: 45 * conceptQs.length, needsReview: true
      })
    }
    chunk(rest, 4).forEach((group, gi) => {
      levels.push({
        id: `level-${chapter.id}-practice-${gi + 1}`, moduleId: 'physique_03', chapterId: chapter.id, kind: 'practice',
        title: { ...titles.practice, fr: `${titles.practice.fr ?? 'Entraînement'} ${rest.length > 4 ? gi + 1 : ''}`.trim() },
        questionIds: group.map((q) => q.id), targetTimeSec: 45 * group.length, needsReview: true
      })
    })
    const bossQs = special.length ? special : standard.slice(-2)
    if (bossQs.length) {
      const availableStars = Math.max(3, (conceptQs.length ? 3 : 0) + chunk(rest, 4).length * 3)
      levels.push({
        id: `level-${chapter.id}-boss`, moduleId: 'physique_03', chapterId: chapter.id, kind: 'boss',
        title: titles.boss, questionIds: bossQs.map((q) => q.id),
        targetTimeSec: 90 * bossQs.length, requiredStars: bossRequiredStars(availableStars), needsReview: true
      })
    }
  }
  return levels
}

export function getLevel(data: LearningData, levelId: string): Level | undefined {
  return buildLevels(data).find((level) => level.id === levelId)
}

export function chapterLevels(data: LearningData, chapterId: string): Level[] {
  return buildLevels(data).filter((level) => level.chapterId === chapterId)
}

/** Deterministic display shuffle so the correct answer is not always first. */
export function displayOrder(questionId: string, count: number): number[] {
  const order = Array.from({ length: count }, (_, i) => i)
  let seed = 0
  for (let i = 0; i < questionId.length; i += 1) seed = (seed * 31 + questionId.charCodeAt(i)) >>> 0
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let i = count - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}
