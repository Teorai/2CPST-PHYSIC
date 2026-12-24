import { describe, expect, it } from 'vitest'
import { localizedText, migrateLanguageMap, migrateLearningLanguageMaps } from './i18n'

describe('i18n language maps', () => {
  it('does not substitute another language when the selected translation is missing', () => {
    expect(localizedText({ fr: 'Français', ar: 'العربية' }, 'en')).toBe('')
    expect(localizedText({ fr: 'Français', ar: 'العربية' }, 'ar')).toBe('العربية')
  })

  it('migrates legacy bilingual maps without inventing an English translation', () => {
    const migrated = migrateLanguageMap({ fr: 'Oscillateur', ar: 'مذبذب' })
    expect(migrated).toEqual({ fr: 'Oscillateur', ar: 'مذبذب' })
  })

  it('migrates chapters, lessons, questions and choices', () => {
    const migrated = migrateLearningLanguageMaps({
      chapters: [{ id: 'ch1', title: { fr: 'Titre', ar: 'عنوان' }, subtitle: {}, lessons: [{ id: 'l1', title: { fr: 'Leçon', ar: 'درس' }, summary: { fr: 'Résumé', ar: 'ملخص' } }] }],
      questions: [{ id: 'q1', prompt: { fr: 'Question', ar: 'سؤال' }, explanation: { fr: 'Explication', ar: 'تفسير' }, choices: [{ fr: 'Oui', ar: 'نعم' }] }]
    })
    expect(migrated.questions[0].prompt).toMatchObject({ fr: 'Question', ar: 'سؤال' })
    expect(migrated.chapters[0].lessons[0].title).toMatchObject({ fr: 'Leçon', ar: 'درس' })
  })
})
