import { Link } from 'react-router-dom'
import type { Language } from '../domain/types'
import { MODULES } from '../modules/modules'
import { localizedText } from '../utils/i18n'
import { useAppStore } from '../store/useAppStore'
import { buildLevels } from '../utils/levels'

function WaveIcon() {
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M2 12c2.5 0 2.5-6 5-6s2.5 12 5 12 2.5-12 5-12 2.5 6 5 6" /></svg>
}

function FieldIcon() {
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="9" ry="3.3" /><ellipse cx="12" cy="12" rx="9" ry="3.3" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="3.3" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" /></svg>
}

export function ModuleGateway() {
  const language = useAppStore((s) => s.language)
  const setModule = useAppStore((s) => s.setCurrentModule)
  const points = useAppStore((s) => s.points)
  const levelResults = useAppStore((s) => s.levelResults)
  const learningData = useAppStore((s) => s.learningData)
  const earnedStars = Object.values(levelResults).reduce((sum, r) => sum + r.stars, 0)
  const totalStars = learningData ? buildLevels(learningData).length * 3 : 0
  const copy = {
    fr: { title: 'Choisir un module', subtitle: 'Reprends ton parcours ou découvre le prochain semestre.', enter: 'Entrer', coming: 'Bientôt disponible', available: 'Disponible au semestre 2', stars: 'Étoiles', xp: 'XP' },
    ar: { title: 'اختر وحدة', subtitle: 'تابع مسارك أو استعرض الفصل القادم.', enter: 'دخول', coming: 'قريباً', available: 'متاح في الفصل الثاني', stars: 'نجوم', xp: 'نقاط' },
    en: { title: 'Choose a module', subtitle: 'Resume your course or preview the next semester.', enter: 'Enter', coming: 'Coming soon', available: 'Available in Semester 2', stars: 'Stars', xp: 'XP' }
  }[language as Language]
  return <main className="gateway-page"><div className="gateway-heading"><span className="eyebrow">ENSH · MODULES</span><h1>{copy.title}</h1><p>{copy.subtitle}</p></div><div className="module-grid">{MODULES.map((module) => {
    const active = module.status === 'active'
    if (!active) return <article className="module-card preview" key={module.id} aria-disabled="true" onClick={() => window.dispatchEvent(new CustomEvent('ensh-toast', { detail: copy.available }))}><div className={`module-card-icon ${module.id}`}><FieldIcon /></div><span className="eyebrow">{localizedText(module.semester, language)}</span><span className="coming-badge">{copy.coming}</span><h2>{localizedText(module.title, language)}</h2><p>{localizedText(module.subtitle, language)}</p><div className="em-static-motif" aria-hidden="true"><span>E</span><i /><span>B</span></div></article>
    return <Link className="module-card active module-card-link" to="/m/physique_03/road" key={module.id} onClick={() => setModule('physique_03')}><div className={`module-card-icon ${module.id}`}><WaveIcon /></div><span className="eyebrow">{localizedText(module.semester, language)}</span><h2>{localizedText(module.title, language)}</h2><p>{localizedText(module.subtitle, language)}</p><div className="gateway-wave" aria-hidden="true"><svg viewBox="0 0 260 44"><path d="M0 22 C20 2 40 42 60 22 S100 2 120 22 S160 42 180 22 S220 2 260 22" /></svg></div><div className="module-stats"><div><b>{points}</b><small>{copy.xp}</small></div><div><b>{`${earnedStars}/${totalStars}`}</b><small>{copy.stars}</small></div></div><span className="button button-primary full-button">{copy.enter}</span></Link>
  })}</div></main>
}
