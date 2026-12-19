import { useEffect, useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import { useAuthStore } from '../store/useAuthStore'
import { MODULES } from '../modules/modules'
import { localizedText } from '../utils/i18n'

export function MistakeVault() {
  const language = useAppStore((s) => s.language)
  const moduleId = useAppStore((s) => s.currentModuleId)
  const authUser = useAuthStore((s) => s.user)
  const mistakes = useAuthStore((s) => s.mistakes)
  const loadMistakes = useAuthStore((s) => s.loadMistakes)
  const [filter, setFilter] = useState<'all' | 'module'>('all')
  useEffect(() => { void loadMistakes() }, [loadMistakes])
  const visible = filter === 'module' ? mistakes.filter((item) => item.moduleId === moduleId) : mistakes
  const empty = visible.length === 0
  const copy = {
    fr: { title: 'Banque d’erreurs', fix: 'Corriger mes erreurs', empty: 'Aucune erreur. Excellent travail !', noXp: 'Les révisions ciblées ne donnent pas de XP.' },
    ar: { title: 'بنك أخطائي', fix: 'صحح أخطائي', empty: 'لا توجد أخطاء. عمل رائع!', noXp: 'المراجعات الموجهة لا تمنح نقاط XP.' },
    en: { title: 'Mistake Vault', fix: 'Fix My Mistakes', empty: 'No mistakes. Great work!', noXp: 'Targeted revision answers give no XP.' }
  }[language]
  return <main className="vault-page"><div className="section-heading"><span className="eyebrow">{authUser ? 'SYNCED · مزامن · SYNCHRONISÉ' : 'GUEST · ضيف · INVITÉ'}</span><h1>{copy.title}</h1></div><div className="vault-toolbar"><div role="group" aria-label="Filter"><button type="button" className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>{language === 'ar' ? 'كل الوحدات' : language === 'en' ? 'All modules' : 'Tous les modules'}</button><button type="button" className={filter === 'module' ? 'active' : ''} onClick={() => setFilter('module')}>{localizedText(MODULES.find((item) => item.id === moduleId)?.title, language)}</button></div><button type="button" className="button button-primary" disabled={empty}>{copy.fix}</button></div>{empty ? <section className="panel vault-empty"><div className="vault-empty-icon" aria-hidden="true">✓</div><h2>{copy.empty}</h2><p>{copy.noXp}</p></section> : <div className="vault-list">{visible.map((item) => <article className="panel vault-item" key={item.id}><div><b>{item.questionId}</b><small>{item.moduleId} · {item.chapterId}</small></div><span>{language === 'ar' ? `أخطاء: ${item.wrongCount}` : language === 'en' ? `Wrong: ${item.wrongCount}` : `Erreurs : ${item.wrongCount}`}</span></article>)}</div>}</main>
}
