import type { LanguageMap, ModuleId } from '../domain/types'

export type BackgroundSceneId = 'atom' | 'vibrationLab' | 'electromagnetismOptics' | 'calm'

export interface ModuleDefinition {
  id: ModuleId
  title: LanguageMap
  subtitle: LanguageMap
  semester: LanguageMap
  icon: 'wave' | 'atom'
  accentPalette: readonly [string, string, string]
  status: 'active' | 'coming_soon'
  backgroundScene: 'vibrationLab' | 'electromagnetismOptics'
}

export const MODULES: readonly ModuleDefinition[] = [
  {
    id: 'physique_03',
    title: { fr: 'Physique 03', ar: 'فيزياء 03', en: 'Physics 03' },
    subtitle: {
      fr: 'Vibrations et ondes mécaniques',
      ar: 'الاهتزازات والموجات الميكانيكية',
      en: 'Vibrations and Mechanical Waves'
    },
    semester: { fr: 'Semestre 1', ar: 'الفصل الأول', en: 'Semester 1' },
    icon: 'wave',
    accentPalette: ['#0EA5E9', '#38BDF8', '#F59E0B'],
    status: 'active',
    backgroundScene: 'vibrationLab'
  },
  {
    id: 'physique_04',
    title: { fr: 'Physique 04', ar: 'فيزياء 04', en: 'Physics 04' },
    subtitle: {
      fr: 'Électromagnétisme et optique',
      ar: 'الكهرومغناطيسية والبصريات',
      en: 'Electromagnetism and Optics'
    },
    semester: { fr: 'Semestre 2', ar: 'الفصل الثاني', en: 'Semester 2' },
    icon: 'atom',
    accentPalette: ['#8B5CF6', '#22D3EE', '#F59E0B'],
    status: 'coming_soon',
    backgroundScene: 'electromagnetismOptics'
  }
]

export function getModule(moduleId: ModuleId): ModuleDefinition {
  return MODULES.find((module) => module.id === moduleId) ?? MODULES[0]
}
