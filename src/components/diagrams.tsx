import { useEffect, useState } from 'react'
import type { Language } from '../domain/types'
import { localizedText } from '../utils/i18n'

export type DiagramId =
  | 'mass-spring-damper'
  | 'simple-pendulum'
  | 'compound-pendulum'
  | 'torsion-pendulum'
  | 'resonance-curves'
  | 'damping-regimes'
  | 'coupled-oscillators'
  | 'wave-propagation'

const LABELS: Record<string, Record<Language, string>> = {
  mass: { fr: 'masse m', ar: 'الكتلة m', en: 'mass m' },
  spring: { fr: 'ressort k', ar: 'النابض k', en: 'spring k' },
  damper: { fr: 'amortisseur α', ar: 'المخمد α', en: 'damper α' },
  displacement: { fr: 'déplacement x', ar: 'الإزاحة x', en: 'displacement x' },
  theta: { fr: 'angle θ', ar: 'الزاوية θ', en: 'angle θ' },
  length: { fr: 'longueur l', ar: 'الطول l', en: 'length l' },
  gravityCenter: { fr: 'centre de masse G', ar: 'مركز الكتلة G', en: 'center of mass G' },
  inertia: { fr: 'moment d’inertie J', ar: 'عزم العطالة J', en: 'moment of inertia J' },
  torsionWire: { fr: 'fil de torsion', ar: 'سلك الفتل', en: 'torsion wire' },
  amplitude: { fr: 'Amplitude', ar: 'السعة', en: 'Amplitude' },
  frequency: { fr: 'Ω (pulsation)', ar: 'Ω (النبضة)', en: 'Ω (angular freq.)' },
  phase: { fr: 'Phase φ', ar: 'الطور φ', en: 'Phase φ' },
  under: { fr: 'sous-amorti', ar: 'خمود ضعيف', en: 'underdamped' },
  critical: { fr: 'critique', ar: 'نقدي', en: 'critical' },
  over: { fr: 'sur-amorti', ar: 'خمود زائد', en: 'overdamped' },
  time: { fr: 'Temps t', ar: 'الزمن t', en: 'Time t' },
  modeIn: { fr: 'mode en phase', ar: 'نمط متوافق الطور', en: 'in-phase mode' },
  modeOut: { fr: 'mode en opposition', ar: 'نمط متعاكس الطور', en: 'out-of-phase mode' },
  wavelength: { fr: 'longueur d’onde λ', ar: 'الطول الموجي λ', en: 'wavelength λ' },
  period: { fr: 'période T', ar: 'الدور T', en: 'period T' },
  velocity: { fr: 'vitesse v', ar: 'السرعة v', en: 'velocity v' },
  zoom: { fr: 'Agrandir le schéma', ar: 'تكبير المخطط', en: 'Enlarge diagram' },
  close: { fr: 'Fermer', ar: 'إغلاق', en: 'Close' }
}

const ink = 'var(--color-foreground)'
const muted = 'var(--color-muted-foreground)'
const accent = 'var(--color-primary)'
const gold = 'var(--color-accent)'

function Text({ x, y, s, color = ink, size = 11, anchor = 'start' }: { x: number; y: number; s: string; color?: string; size?: number; anchor?: string }) {
  return <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor as 'start' | 'middle' | 'end'} fontFamily="inherit">{s}</text>
}

function MassSpringDamper({ L }: { L: (k: keyof typeof LABELS) => string }) {
  return <>
    <line x1="168" y1="42" x2="168" y2="130" stroke={muted} strokeWidth="2" />
    <rect x="178" y="72" width="52" height="36" rx="4" fill="none" stroke={ink} strokeWidth="2" />
    <Text x={204} y={94} s="m" anchor="middle" size={14} />
    <polyline points="44,90 56,78 68,102 80,78 92,102 104,78 116,102 128,90" fill="none" stroke={accent} strokeWidth="2" />
    <line x1="44" y1="90" x2="130" y2="90" stroke={accent} strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
    <rect x="232" y="80" width="30" height="20" fill="none" stroke={gold} strokeWidth="2" />
    <line x1="230" y1="90" x2="262" y2="90" stroke={gold} strokeWidth="2" />
    <line x1="230" y1="74" x2="230" y2="106" stroke={muted} strokeWidth="2" />
    <line x1="204" y1="126" x2="246" y2="126" stroke={ink} strokeWidth="1.5" />
    <polygon points="246,122 246,130 254,126" fill={ink} />
    <Text x={178} y={66} s={L('spring')} color={accent} />
    <Text x={228} y={66} s={L('damper')} color={gold} />
    <Text x={204} y={142} s={L('displacement')} anchor="middle" />
    <line x1="178" y1="90" x2="150" y2="90" stroke={gold} strokeWidth="2" />
    <polygon points="150,86 150,94 140,90" fill={gold} />
  </>
}

function SimplePendulum({ L }: { L: (k: keyof typeof LABELS) => string }) {
  const bob = { x: 205, y: 118 }
  return <>
    <line x1="120" y1="36" x2="200" y2="36" stroke={muted} strokeWidth="3" />
    <line x1="160" y1="36" x2="160" y2="140" stroke={muted} strokeDasharray="4 4" />
    <line x1="160" y1="36" x2={bob.x} y2={bob.y} stroke={ink} strokeWidth="2" />
    <circle cx={bob.x} cy={bob.y} r="13" fill="none" stroke={accent} strokeWidth="2" />
    <Text x={bob.x} y={bob.y + 4} s="m" anchor="middle" size={12} />
    <path d="M160 92 A56 56 0 0 1 188 86" fill="none" stroke={gold} strokeWidth="1.5" />
    <Text x={172} y={100} s="θ" color={gold} size={14} />
    <Text x={186} y={70} s={L('length')} color={muted} />
    <Text x={120} y={28} s={L('theta')} color={muted} />
  </>
}

function CompoundPendulum({ L }: { L: (k: keyof typeof LABELS) => string }) {
  return <>
    <line x1="90" y1="34" x2="170" y2="34" stroke={muted} strokeWidth="3" />
    <line x1="130" y1="34" x2="130" y2="142" stroke={muted} strokeDasharray="4 4" />
    <line x1="130" y1="34" x2="168" y2="128" stroke={ink} strokeWidth="3" />
    <circle cx="150" cy="86" r="5" fill={accent} />
    <Text x={160} y={90} s="G" color={accent} size={13} />
    <path d="M130 78 A44 44 0 0 1 152 72" fill="none" stroke={gold} strokeWidth="1.5" />
    <Text x={118} y={66} s="θ" color={gold} size={14} />
    <Text x={186} y={96} s={L('gravityCenter')} color={accent} size={10} />
    <Text x={196} y={124} s={L('inertia')} color={muted} size={10} />
    <Text x={92} y={30} s="O" color={muted} size={13} />
  </>
}

function TorsionPendulum({ L }: { L: (k: keyof typeof LABELS) => string }) {
  return <>
    <line x1="160" y1="28" x2="160" y2="86" stroke={accent} strokeWidth="2" />
    <ellipse cx="160" cy="100" rx="72" ry="18" fill="none" stroke={ink} strokeWidth="2" />
    <ellipse cx="160" cy="100" rx="28" ry="7" fill="none" stroke={muted} strokeDasharray="3 3" />
    <path d="M232 100 A72 18 0 0 1 190 116" fill="none" stroke={gold} strokeWidth="1.5" />
    <Text x={196} y={88} s="θ" color={gold} size={14} />
    <Text x={176} y={56} s={L('torsionWire')} color={accent} size={10} />
    <Text x={128} y={140} s={L('inertia')} color={muted} size={10} />
  </>
}

function ResonanceCurves({ L }: { L: (k: keyof typeof LABELS) => string }) {
  return <>
    <line x1="52" y1="18" x2="52" y2="140" stroke={muted} strokeWidth="1.5" />
    <line x1="52" y1="140" x2="300" y2="140" stroke={muted} strokeWidth="1.5" />
    <path d="M56 128 C110 124 150 40 178 34 C210 40 250 110 296 122" fill="none" stroke={accent} strokeWidth="2.5" />
    <path d="M56 34 C140 44 200 70 296 118" fill="none" stroke={gold} strokeWidth="2" strokeDasharray="5 3" />
    <line x1="178" y1="34" x2="178" y2="140" stroke={muted} strokeDasharray="3 4" />
    <Text x={182} y={152} s="ω₀" size={12} />
    <Text x={60} y={30} s={L('amplitude')} color={accent} size={10} />
    <Text x={216} y={66} s={L('phase')} color={gold} size={10} />
    <Text x={228} y={152} s={L('frequency')} color={muted} size={10} />
  </>
}

function DampingRegimes({ L }: { L: (k: keyof typeof LABELS) => string }) {
  return <>
    <line x1="44" y1="20" x2="44" y2="138" stroke={muted} strokeWidth="1.5" />
    <line x1="44" y1="138" x2="302" y2="138" stroke={muted} strokeWidth="1.5" />
    <path d="M50 36 C90 60 120 78 150 96 C190 120 240 132 296 136" fill="none" stroke={accent} strokeWidth="2.5" />
    <path d="M50 110 C90 118 130 128 180 134 C220 137 260 138 296 138" fill="none" stroke={gold} strokeWidth="2.5" />
    <path d="M50 60 C90 100 110 116 150 126 C200 136 250 122 296 60" fill="none" stroke={muted} strokeWidth="2" strokeDasharray="5 3" opacity="0" />
    <path d="M52 44 C100 70 130 120 120 138 M130 132 C170 120 220 96 296 96" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="6 3" />
    <line x1="44" y1="84" x2="302" y2="84" stroke={muted} strokeDasharray="3 4" opacity="0.6" />
    <Text x={56} y={30} s={L('under')} color={accent} size={10} />
    <Text x={200} y={122} s={L('critical')} color={gold} size={10} />
    <Text x={210} y={133} s={L('over')} color="#94A3B8" size={10} />
    <Text x={244} y={152} s={L('time')} color={muted} size={10} />
  </>
}

function CoupledOscillators({ L }: { L: (k: keyof typeof LABELS) => string }) {
  return <>
    <line x1="36" y1="44" x2="36" y2="128" stroke={muted} strokeWidth="3" />
    <line x1="284" y1="44" x2="284" y2="128" stroke={muted} strokeWidth="3" />
    <polyline points="36,84 50,72 64,96 78,72 92,84" fill="none" stroke={accent} strokeWidth="2" />
    <rect x="92" y="68" width="42" height="32" rx="4" fill="none" stroke={ink} strokeWidth="2" />
    <Text x={113} y={88} s="m₁" anchor="middle" />
    <polyline points="134,84 148,72 162,96 176,72 190,84" fill="none" stroke={gold} strokeWidth="2" />
    <rect x="190" y="68" width="42" height="32" rx="4" fill="none" stroke={ink} strokeWidth="2" />
    <Text x={211} y={88} s="m₂" anchor="middle" />
    <polyline points="232,84 244,72 256,96 268,72 280,84" fill="none" stroke={accent} strokeWidth="2" />
    <Text x={92} y={56} s={L('modeIn')} color={gold} size={10} />
    <Text x={190} y={56} s={L('modeOut')} color={gold} size={10} />
  </>
}

function WavePropagation({ L }: { L: (k: keyof typeof LABELS) => string }) {
  const pts: string[] = []
  for (let x = 32; x <= 300; x += 6) {
    const y = 84 + Math.sin((x - 32) / 268 * Math.PI * 4) * 34
    pts.push(`${x},${y.toFixed(1)}`)
  }
  return <>
    <line x1="28" y1="84" x2="308" y2="84" stroke={muted} strokeDasharray="4 4" />
    <polyline points={pts.join(' ')} fill="none" stroke={accent} strokeWidth="2.5" />
    <line x1="32" y1="132" x2="166" y2="132" stroke={gold} strokeWidth="1.5" />
    <polygon points="32,128 32,136 24,132" fill={gold} />
    <polygon points="166,128 166,136 174,132" fill={gold} />
    <Text x={99} y={148} s={L('wavelength')} color={gold} anchor="middle" size={10} />
    <line x1="40" y1="52" x2="70" y2="52" stroke={ink} strokeWidth="1.5" />
    <polygon points="70,48 70,56 78,52" fill={ink} />
    <Text x={84} y={56} s={L('velocity')} size={10} />
    <Text x={250} y={56} s={L('period')} color={muted} size={10} />
  </>
}

const RENDERERS: Record<DiagramId, (p: { L: (k: keyof typeof LABELS) => string }) => React.ReactNode> = {
  'mass-spring-damper': MassSpringDamper,
  'simple-pendulum': SimplePendulum,
  'compound-pendulum': CompoundPendulum,
  'torsion-pendulum': TorsionPendulum,
  'resonance-curves': ResonanceCurves,
  'damping-regimes': DampingRegimes,
  'coupled-oscillators': CoupledOscillators,
  'wave-propagation': WavePropagation
}

export function diagramForLesson(lessonId: string, chapterId: string): DiagramId {
  if (lessonId === 'pendule-simple') return 'simple-pendulum'
  if (chapterId === 'ch5') return 'wave-propagation'
  if (chapterId === 'ch4') return 'coupled-oscillators'
  if (chapterId === 'ch3') return 'resonance-curves'
  if (chapterId === 'ch2') return 'damping-regimes'
  return 'mass-spring-damper'
}

export default function Diagram({ id, language, zoomable = true, constrained = true }: { id: DiagramId; language: Language; zoomable?: boolean; constrained?: boolean }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  const L = (k: keyof typeof LABELS) => localizedText(LABELS[k], language)
  const Body = RENDERERS[id]
  const svg = (large: boolean) => (
    <svg viewBox="0 0 320 160" role="img" aria-label={L('mass')} className={constrained && !large ? 'w-full max-w-md mx-auto h-auto max-h-48' : 'w-full max-w-md mx-auto h-auto max-h-48'}>
      <title>{L('mass')}</title>
      <desc>{id}</desc>
      <Body L={L} />
    </svg>
  )
  return <>
    <figure className="diagram-figure">
      {zoomable
        ? <button type="button" className="diagram-zoom-button" onClick={() => setOpen(true)} aria-label={L('zoom')}>{svg(false)}</button>
        : svg(false)}
    </figure>
    {open && <div className="diagram-overlay" role="dialog" aria-modal="true" aria-label={L('zoom')} onClick={() => setOpen(false)}>
      <div className="diagram-overlay-card" onClick={(e) => e.stopPropagation()}>
        {svg(true)}
        <button type="button" className="button button-quiet" onClick={() => setOpen(false)}>{L('close')}</button>
      </div>
    </div>}
  </>
}
