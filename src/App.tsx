import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useAppStore } from './store/useAppStore'
import { parseLearningData } from './utils/content'
import { getEffectiveBackgroundMode } from './utils/backgroundMode'
import type { Language, LanguageMap, Question } from './domain/types'
import { MathText } from './components/MathText'
import { localizedText } from './utils/i18n'
import { useAuthStore } from './store/useAuthStore'
import { AuthEntry, LoginPage, RegisterPage } from './components/AuthPages'
import { collection, doc, getDoc, getDocs, limit, orderBy, query } from 'firebase/firestore'
import { firestore } from './lib/firebase'
import { LoadingSplash } from './components/LoadingSplash'
import { ModuleGateway } from './components/ModuleGateway'
import { getModule } from './modules/modules'
import { EquationBuilder } from './components/EquationBuilder'
import { buildChallengeCard } from './utils/challengeCard'
import Diagram, { diagramForLesson } from './components/diagrams'
import type { DiagramId } from './components/diagrams'
import { chapterLevels, getLevel, starsForScore } from './utils/levels'

const LiveBackground = lazy(() => import('./components/LiveBackground'))

function shuffleInPlace<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

function prepareQuizQuestions(questions: Question[], level: ReturnType<typeof getLevel> | null): Question[] {
  const selected = shuffleInPlace([...questions])
  const picked = level ? selected : selected.slice(0, Math.min(12, selected.length))
  return picked.map((question) => {
    const choices = shuffleInPlace([...question.choices])
    return {
      ...question,
      choices,
      answer: choices.indexOf(question.choices[question.answer])
    }
  })
}
const AtomBackground = lazy(() => import('./components/AtomBackground'))

const copy = {
  fr: {
    home: 'Accueil', road: 'Parcours', courses: 'Cours', quiz: 'Quiz focus', leaderboard: 'Classement',
    profile: 'Profil', admin: 'Admin', greeting: 'Prêt·e à progresser ?', continue: 'Continuer à apprendre',
    overview: 'Ton espace de révision', chapters: 'Chapitres', lessons: 'Leçons', progress: 'Progression',
    focus: 'Session focus', focusSub: 'Une question à la fois, sans pression.', start: 'Lancer un quiz',
    roadTitle: 'Ta route vers la maîtrise', roadSub: 'Avance à ton rythme, étape après étape.',
    coursesTitle: 'Explorer les cours', coursesSub: 'Des repères pour apprendre, à partir de tes supports officiels.',
    leaderboardTitle: 'Classement', leaderboardSub: 'Les meilleurs scores de la cohorte ENSH.',
    profileTitle: 'Ton profil', name: 'Nom affiché', save: 'Enregistrer', totalPoints: 'Points cumulés',
    adminTitle: 'Espace admin', adminSub: 'Gestion du contenu du module.',
    all: 'Tous les chapitres', solved: 'Leçon terminée', review: 'À retenir',
    answer: 'Valider', next: 'Question suivante', result: 'Résultat', done: 'Terminer le quiz',
    explanation: 'Explication', timer: 'Temps focus', loading: 'Préparation de ton espace…',
    pinLabel: 'Code PIN administrateur', unlock: 'Déverrouiller', close: 'Fermer',
    export: 'Exporter le contenu', import: 'Importer un fichier JSON', locked: 'Accès protégé',
    importOk: 'Contenu importé avec succès.', importError: 'Fichier invalide. Vérifie le format JSON.',
    empty: 'Aucun cours disponible.', displaySettings: 'Réglages d’affichage', theme: 'Thème',
    dark: 'Sombre', light: 'Clair', switchToLight: 'Passer au thème clair',
    switchToDark: 'Passer au thème sombre', background: 'Fond animé', full: 'Complet',
    calm: 'Calme', off: 'Désactivé', backgroundHint: 'Le mode calme est activé automatiquement pendant le quiz.',
    preferences: 'Préférences', settingsIntro: 'Tes préférences sont enregistrées sur cet appareil.',
    languageName: 'Langue', change: 'Modifier', brandTagline: 'Espace d’étude',
    breadcrumb: 'ESPACE D’APPRENTISSAGE', navCaption: 'ESPACE ÉLÈVE', offline: 'Mode hors ligne actif',
    roadEyebrow: 'PARCOURS', chapterLabel: 'CHAPITRE', stageLabel: 'ÉTAPE',
    courseEyebrow: 'BIBLIOTHÈQUE', profileEyebrow: 'ESPACE PERSONNEL', student: 'ÉLÈVE',
    community: 'COMMUNAUTÉ', formulaReference: 'RELATION À TITRE ILLUSTRATIF',
    lessonCaveat: 'La lecture est déclarative et ne prouve pas la compréhension.',
    question: 'QUESTION', focusEyebrow: 'MODE FOCUS · 10 MIN', exit: 'Quitter',
    exitConfirm: 'Quitter le niveau ? La progression en cours sera perdue.',
    retry: 'Réessayer', challengeFriend: 'Défier un camarade', challengeCopied: 'Défi copié',
    xpWriteError: 'La progression est enregistrée localement, mais la synchronisation XP a échoué.',
    required: 'requis',
    currentPassword: 'Mot de passe actuel', newPassword: 'Nouveau mot de passe',
    changePassword: 'Changer le mot de passe', updated: 'Modifié',
    reauth: 'Réauthentification requise', logout: 'Déconnexion',
    deleteAccount: 'Supprimer le compte et les données', accountDeleted: 'Compte supprimé',
    passwordRequired: 'Mot de passe requis', threeLanguages: '3 langues',
    login: 'Connexion'
  },
  ar: {
    home: 'الرئيسية', road: 'الخريطة', courses: 'الدروس', quiz: 'اختبار التركيز', leaderboard: 'المتصدرين',
    profile: 'الملف', admin: 'الإدارة', greeting: 'هل أنت مستعد للتقدم؟', continue: 'تابع التعلم',
    overview: 'مساحة المراجعة', chapters: 'الفصول', lessons: 'الدروس', progress: 'التقدم',
    focus: 'جلسة تركيز', focusSub: 'سؤال واحد في كل مرة، دون ضغط.', start: 'ابدأ الاختبار',
    roadTitle: 'طريقك نحو الإتقان', roadSub: 'تقدم بالسرعة التي تناسبك، خطوة بعد خطوة.',
    coursesTitle: 'استكشف الدروس', coursesSub: 'مراجع للتعلم، اعتمد عليها مع مصادر المقرر الرسمية.',
    leaderboardTitle: 'لوحة المتصدرين', leaderboardSub: 'أفضل النتائج في دفعة المدرسة.',
    profileTitle: 'ملفك الشخصي', name: 'الاسم الظاهر', save: 'حفظ', totalPoints: 'مجموع النقاط',
    adminTitle: 'مساحة الإدارة', adminSub: 'أدوات محلية لإدارة المحتوى التجريبي.',
    all: 'كل الفصول', solved: 'تم إكمال الدرس', review: 'مراجعة',
    answer: 'تأكيد', next: 'السؤال التالي', result: 'النتيجة', done: 'إنهاء الاختبار',
    explanation: 'التفسير', timer: 'وقت التركيز', loading: 'جارٍ إعداد مساحتك…',
    pinLabel: 'رمز PIN للمسؤول', unlock: 'فتح القفل', close: 'إغلاق',
    export: 'تصدير المحتوى', import: 'استيراد ملف JSON', locked: 'الوصول محمي',
    importOk: 'تم استيراد المحتوى بنجاح.', importError: 'الملف غير صالح. تحقق من تنسيق JSON.',
    empty: 'لا توجد دروس متاحة.', displaySettings: 'إعدادات العرض', theme: 'المظهر',
    dark: 'داكن', light: 'فاتح', switchToLight: 'التبديل إلى المظهر الفاتح',
    switchToDark: 'التبديل إلى المظهر الداكن', background: 'حركة الخلفية', full: 'كامل',
    calm: 'هادئ', off: 'إيقاف', backgroundHint: 'يتم تفعيل الوضع الهادئ تلقائيًا أثناء الاختبار.',
    preferences: 'التفضيلات', settingsIntro: 'تُحفظ تفضيلاتك على هذا الجهاز.',
    languageName: 'اللغة', change: 'تغيير', brandTagline: 'مساحة الدراسة',
    breadcrumb: 'مساحة التعلم', navCaption: 'مساحة الطالب', offline: 'وضع العمل دون اتصال نشط',
    roadEyebrow: 'المسار', chapterLabel: 'الفصل', stageLabel: 'المرحلة',
    courseEyebrow: 'المكتبة', profileEyebrow: 'المساحة الشخصية', student: 'طالب',
    community: 'المجتمع', formulaReference: 'علاقة توضيحية',
    lessonCaveat: 'القراءة إقرار ذاتي ولا تثبت الفهم.',
    question: 'السؤال', focusEyebrow: 'وضع التركيز · 10 دقائق', exit: 'خروج',
    exitConfirm: 'هل تريد مغادرة المستوى؟ سيُفقد التقدم الحالي.',
    retry: 'إعادة المحاولة', challengeFriend: 'تحدَّ زميلًا', challengeCopied: 'تم نسخ التحدي',
    xpWriteError: 'تم حفظ التقدم محليًا، لكن تعذرت مزامنة نقاط XP.',
    required: 'مطلوب',
    currentPassword: 'كلمة المرور الحالية', newPassword: 'كلمة مرور جديدة',
    changePassword: 'تغيير كلمة المرور', updated: 'تم التحديث',
    reauth: 'إعادة المصادقة مطلوبة', logout: 'تسجيل الخروج',
    deleteAccount: 'حذف الحساب والبيانات', accountDeleted: 'تم حذف الحساب',
    passwordRequired: 'كلمة المرور مطلوبة', threeLanguages: '3 لغات',
    login: 'تسجيل الدخول'
  },
  en: {
    home: 'Home', road: 'Road', courses: 'Courses', quiz: 'Focus Quiz', leaderboard: 'Leaderboard',
    profile: 'Profile', admin: 'Admin', greeting: 'Ready to make progress?', continue: 'Continue learning',
    overview: 'Your study space', chapters: 'Chapters', lessons: 'Lessons', progress: 'Progress',
    focus: 'Focus session', focusSub: 'One question at a time, without pressure.', start: 'Start quiz',
    roadTitle: 'Your path to mastery', roadSub: 'Progress at your pace, step by step.',
    coursesTitle: 'Explore courses', coursesSub: 'Study guides based on your official resources.',
    leaderboardTitle: 'Leaderboard', leaderboardSub: 'Top scores from the ENSH cohort.',
    profileTitle: 'Your profile', name: 'Display name', save: 'Save', totalPoints: 'Total points',
    adminTitle: 'Admin area', adminSub: 'Module content management.',
    all: 'All chapters', solved: 'Lesson completed', review: 'Review',
    answer: 'Validate', next: 'Next question', result: 'Result', done: 'Finish quiz',
    explanation: 'Explanation', timer: 'Focus time', loading: 'Preparing your space…',
    pinLabel: 'Administrator PIN code', unlock: 'Unlock', close: 'Close',
    export: 'Export content', import: 'Import a JSON file', locked: 'Protected access',
    importOk: 'Content imported successfully.', importError: 'Invalid file. Check the JSON format.',
    empty: 'No courses available.', displaySettings: 'Display settings', theme: 'Theme',
    dark: 'Dark', light: 'Light', switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme', background: 'Animated background', full: 'Full',
    calm: 'Calm', off: 'Off', backgroundHint: 'Calm mode is activated automatically during quizzes.',
    preferences: 'Preferences', settingsIntro: 'Your preferences are saved on this device.',
    languageName: 'Language', change: 'Change', brandTagline: 'Study space',
    breadcrumb: 'LEARNING SPACE', navCaption: 'STUDENT SPACE', offline: 'Offline mode active',
    roadEyebrow: 'ROAD', chapterLabel: 'CHAPTER', stageLabel: 'STAGE',
    courseEyebrow: 'LIBRARY', profileEyebrow: 'PERSONAL SPACE', student: 'STUDENT',
    community: 'COMMUNITY', formulaReference: 'ILLUSTRATIVE RELATION',
    lessonCaveat: 'Reading is self-reported and does not prove understanding.',
    question: 'QUESTION', focusEyebrow: 'FOCUS MODE · 10 MIN', exit: 'Exit',
    exitConfirm: 'Leave this level? Your current progress will be lost.',
    retry: 'Retry', challengeFriend: 'Challenge a friend', challengeCopied: 'Challenge copied',
    xpWriteError: 'Progress was saved locally, but XP synchronization failed.',
    required: 'required',
    currentPassword: 'Current password', newPassword: 'New password',
    changePassword: 'Change password', updated: 'Updated',
    reauth: 'Re-authentication required', logout: 'Sign out',
    deleteAccount: 'Delete account and data', accountDeleted: 'Account deleted',
    passwordRequired: 'Password required', threeLanguages: '3 languages',
    login: 'Sign in'
  }
} satisfies Record<Language, Record<string, string>>

type IconName = 'home' | 'road' | 'book' | 'quiz' | 'chart' | 'user' | 'settings' | 'wave' | 'atom' | 'star' | 'check' | 'arrow' | 'back' | 'info' | 'timer' | 'sun' | 'moon' | 'lock' | 'download' | 'upload' | 'language' | 'close'

function Icon({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) {
  let glyph: ReactNode
  switch (name) {
    case 'home': glyph = <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></>; break
    case 'road': glyph = <><path d="M8 3 6 21M16 3l2 18" /><path d="M12 4v3m0 4v3m0 4v2" /></>; break
    case 'book': glyph = <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" /><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20" /></>; break
    case 'quiz': glyph = <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>; break
    case 'chart': glyph = <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-4 3 2 6-7" /></>; break
    case 'user': glyph = <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>; break
    case 'settings': glyph = <><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z" /></>; break
    case 'wave': glyph = <path d="M2 12c2.5 0 2.5-6 5-6s2.5 12 5 12 2.5-12 5-12 2.5 6 5 6" />; break
    case 'atom': glyph = <><ellipse cx="12" cy="12" rx="9" ry="3.3" /><ellipse cx="12" cy="12" rx="9" ry="3.3" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="3.3" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" /></>; break
    case 'star': glyph = <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />; break
    case 'check': glyph = <path d="m5 12 4 4L19 6" />; break
    case 'arrow': glyph = <><path d="M7 17 17 7M7 7h10v10" /></>; break
    case 'back': glyph = <path d="M19 12H5m7 7-7-7 7-7" />; break
    case 'info': glyph = <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>; break
    case 'timer': glyph = <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l3 2M9 2h6m-3 0v3" /></>; break
    case 'sun': glyph = <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>; break
    case 'moon': glyph = <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />; break
    case 'lock': glyph = <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" /></>; break
    case 'download': glyph = <><path d="M12 3v12m-5-5 5 5 5-5" /><path d="M5 17v4h14v-4" /></>; break
    case 'upload': glyph = <><path d="M12 15V3m-5 5 5-5 5 5" /><path d="M5 17v4h14v-4" /></>; break
    case 'language': glyph = <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>; break
    case 'close': glyph = <path d="m6 6 12 12M18 6 6 18" />; break
  }
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{glyph}</svg>
}

const chapterIcons: IconName[] = ['wave', 'timer', 'chart', 'quiz', 'book']

function App() {
  const loadData = useAppStore((s) => s.loadData)
  const language = useAppStore((s) => s.language)
  const theme = useAppStore((s) => s.theme)
  const backgroundMode = useAppStore((s) => s.backgroundMode)
  const data = useAppStore((s) => s.learningData)
  const location = useLocation()
  const reducedMotion = useReducedMotion()
  const effectiveBackgroundMode = getEffectiveBackgroundMode(backgroundMode, location.pathname)
  const chapterId = location.pathname.match(/\/(?:lesson|courses)\/([^/]+)/)?.[1] ?? null
  const startAuth = useAuthStore((s) => s.start)
  const authUser = useAuthStore((s) => s.user)
  const authLoading = useAuthStore((s) => s.loading)
  const [initialLoadingComplete, setInitialLoadingComplete] = useState(false)
  const currentModuleId = useAppStore((s) => s.currentModuleId)
  const [toast, setToast] = useState('')
  useEffect(() => startAuth(), [startAuth])
  useEffect(() => { void loadData() }, [loadData])
  useEffect(() => {
    const listener = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail
      setToast(detail)
      window.setTimeout(() => setToast(''), 3200)
    }
    window.addEventListener('ensh-toast', listener)
    return () => window.removeEventListener('ensh-toast', listener)
  }, [])
  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.dataset.theme = theme
    const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--color-background').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor)
  }, [language, theme])
  if (!initialLoadingComplete) return <LoadingSplash language={language} theme={theme} mode={effectiveBackgroundMode} authLoading={authLoading} contentLoaded={Boolean(data)} onReady={() => setInitialLoadingComplete(true)} />
  const moduleScene = getModule(currentModuleId).backgroundScene
  const onAtomRoute = location.pathname === '/' || location.pathname === '/gateway'
  const calmNonModule = ['/login', '/register', '/profile'].includes(location.pathname)
  const liveScene = calmNonModule ? 'calm' : moduleScene
  const inQuiz = /(^|\/)quiz\/?$/.test(location.pathname)
  return <>
    {onAtomRoute && effectiveBackgroundMode !== 'off'
      ? <Suspense fallback={null}><AtomBackground mode={effectiveBackgroundMode} theme={theme} chapterId={null} routeKey="gateway" /></Suspense>
      : <Suspense fallback={null}><LiveBackground scene={liveScene} mode={effectiveBackgroundMode} theme={theme} chapterId={chapterId} language={language} /></Suspense>}
    <div className={`app-shell ${inQuiz ? 'focus-shell' : ''}`}>
      <Sidebar />
      <main className={`main-area ${inQuiz ? 'focus-mode' : ''}`}>
        <Topbar />
        {toast && <div className="entry-toast" role="status">{toast}</div>}
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -5 }} transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 270, damping: 28 }} className="page-wrap">
          <Routes>
            <Route path="/" element={authLoading ? null : (authUser ? <Navigate to="/gateway" replace /> : <AuthEntry />)} />
            <Route path="/gateway" element={<RequireAuth><ModuleGateway /></RequireAuth>} />
            <Route path="/m/physique_04/*" element={<RequireAuth><Physique04Redirect /></RequireAuth>} />
            <Route path="/m/:moduleId/road" element={<RequireAuth><Road /></RequireAuth>} />
            <Route path="/m/:moduleId/courses" element={<RequireAuth><Courses /></RequireAuth>} />
            <Route path="/m/:moduleId/courses/:chapterId" element={<RequireAuth><ChapterStudy /></RequireAuth>} />
            <Route path="/m/:moduleId/quiz" element={<RequireAuth><Quiz /></RequireAuth>} />
            <Route path="/m/:moduleId/lesson/:chapterId/:lessonId" element={<RequireAuth><LessonPage /></RequireAuth>} />
            <Route path="/road" element={<ModuleRedirect suffix="/road" />} />
            <Route path="/courses" element={<ModuleRedirect suffix="/courses" />} />
            <Route path="/quiz" element={<ModuleRedirect suffix="/quiz" />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/lesson/:chapterId/:lessonId" element={<LessonPage />} />
            <Route path="/login" element={authLoading ? null : <LoginPage />} />
            <Route path="/register" element={authLoading ? null : <RegisterPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  </>
}

function ModuleRedirect({ suffix }: { suffix: string }) {
  const moduleId = useAppStore((s) => s.currentModuleId)
  return <Navigate to={`/m/${moduleId}${suffix}`} replace />
}

function RequireAuth({ children }: { children: ReactNode }) {
  const authUser = useAuthStore((s) => s.user)
  const authLoading = useAuthStore((s) => s.loading)
  if (authLoading) return null
  return authUser ? <>{children}</> : <Navigate to="/" replace />
}

function Physique04Redirect() {
  const language = useAppStore((s) => s.language)
  useEffect(() => {
    const message = language === 'ar' ? 'متاح في الفصل الثاني' : language === 'en' ? 'Available in Semester 2' : 'Disponible au semestre 2'
    window.dispatchEvent(new CustomEvent('ensh-toast', { detail: message }))
  }, [language])
  return <Navigate to="/gateway" replace />
}

function Sidebar() {
  const t = copy[useAppStore((s) => s.language)]
  const points = useAppStore((s) => s.points)
  const moduleId = useAppStore((s) => s.currentModuleId)
  const authUser = useAuthStore((s) => s.user)
  const profile = useAuthStore((s) => s.profile)
  const appDisplayName = useAppStore((s) => s.displayName)
  const primary: Array<[string, IconName, string]> = [[`/m/${moduleId}/road`, 'road', t.road], [`/m/${moduleId}/courses`, 'book', t.courses], ['/leaderboard', 'chart', t.leaderboard], ['/profile', 'user', t.profile]]
  const secondary: Array<[string, IconName, string]> = [['/gateway', 'atom', t.home], [`/m/${moduleId}/quiz`, 'quiz', t.quiz], ['/admin', 'settings', t.admin]]
  return <aside className="sidebar">
    <Link to="/" className="brand"><span className="brand-mark"><Icon name="atom" size={22} /></span><span>Physique <small>2CPS · {t.brandTagline}</small></span></Link>
    <div className="nav-caption">{t.navCaption}</div>
    <nav>{primary.map(([to, icon, label]) => <NavLink key={to} to={to} className={({ isActive }) => `nav-link nav-primary ${isActive ? 'active' : ''}`}><span className="nav-icon"><Icon name={icon} size={18} /></span>{label}</NavLink>)}{secondary.map(([to, icon, label]) => <NavLink key={to} to={to} className={({ isActive }) => `nav-link nav-secondary ${isActive ? 'active' : ''}`}><span className="nav-icon"><Icon name={icon} size={18} /></span>{label}</NavLink>)}</nav>
    <div className="sidebar-bottom"><div className="mini-profile"><div className="avatar"><Icon name="star" size={15} /></div><div><b>{profile?.name || authUser?.displayName || appDisplayName}</b><small>{points} XP</small></div></div><div className="sync-state"><span className="status-dot" /> {t.offline}</div></div>
  </aside>
}

function Topbar() {
  const language = useAppStore((s) => s.language)
  const setLanguage = useAppStore((s) => s.setLanguage)
  const points = useAppStore((s) => s.points)
  const theme = useAppStore((s) => s.theme)
  const setTheme = useAppStore((s) => s.setTheme)
  const backgroundMode = useAppStore((s) => s.backgroundMode)
  const setBackgroundMode = useAppStore((s) => s.setBackgroundMode)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const t = copy[language]
  return <header className="topbar"><div className="breadcrumb">{t.breadcrumb} <span>/</span> <b>{t.overview}</b></div><div className="top-actions"><span className="points-pill"><Icon name="star" size={14} /> {points} XP</span><div className="display-settings"><button className="display-settings-toggle" type="button" onClick={() => setSettingsOpen(!settingsOpen)} aria-label={t.displaySettings} aria-expanded={settingsOpen} aria-controls="display-settings-panel"><Icon name="settings" size={18} /></button>{settingsOpen && <div className="display-settings-panel" id="display-settings-panel" role="group" aria-label={t.displaySettings}><div className="setting-row"><span>{t.theme}</span><button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />{theme === 'dark' ? t.dark : t.light}</button></div><label htmlFor="background-mode">{t.background}</label><select id="background-mode" value={backgroundMode} onChange={(event) => { const mode = event.target.value; if (mode === 'full' || mode === 'calm' || mode === 'off') setBackgroundMode(mode) }}><option value="full">{t.full}</option><option value="calm">{t.calm}</option><option value="off">{t.off}</option></select></div>}</div><div className="language-menu" role="group" aria-label={t.languageName}>{(['ar', 'fr', 'en'] as const).map((item) => <button key={item} type="button" className={language === item ? 'active' : ''} onClick={() => setLanguage(item)} lang={item} aria-pressed={language === item}>{item.toUpperCase()}</button>)}</div><Link className="avatar top-avatar" to="/profile" aria-label={t.profile}><Icon name="star" size={15} /></Link></div></header>
}

function SectionHeading({ title, subtitle, eyebrow }: { title: string; subtitle?: string; eyebrow?: string }) {
  return <div className="section-heading">{eyebrow && <span className="eyebrow"><MathText text={eyebrow} /></span>}<h1><MathText text={title} /></h1>{subtitle && <p><MathText text={subtitle} /></p>}</div>
}


function Road() {
  const { moduleId: routeModuleId } = useParams()
  useEffect(() => {
    if (routeModuleId === 'physique_03' || routeModuleId === 'physique_04') useAppStore.getState().setCurrentModule(routeModuleId)
  }, [routeModuleId])
  const language = useAppStore((s) => s.language)
  const t = copy[language]
  const data = useAppStore((s) => s.learningData)!
  const completed = useAppStore((s) => s.completedLessons)
  const authUid = useAuthStore((s) => s.user?.uid)
  const moduleId = useAppStore((s) => s.currentModuleId)
  useEffect(() => {
    if (!authUid) return
    let cancelled = false
    void getDoc(doc(firestore, 'users', authUid)).then((snapshot) => {
      if (cancelled || !snapshot.exists()) return
      const savedStars = snapshot.data().starsByLevel
      if (savedStars && typeof savedStars === 'object') {
        useAppStore.getState().hydrateLevelStars(savedStars as Record<string, number>)
      }
    }).catch((error: unknown) => console.error('Failed to load saved Road stars:', error))
    return () => { cancelled = true }
  }, [authUid])
  const chapters = data.chapters.filter((chapter) => !chapter.moduleId || chapter.moduleId === moduleId)
  return <><SectionHeading eyebrow={t.roadEyebrow} title={t.roadTitle} subtitle={t.roadSub} />
    <div className="road-list"><svg className="road-wave" viewBox="0 0 28 120" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M14 0C-2 22 30 38 14 60S30 98 14 120" /></svg>{chapters.map((chapter, index) => {
      const isComplete = chapter.lessons.length > 0 && chapter.lessons.every((lesson) => completed.includes(lesson.id))
      const previousComplete = chapters.slice(0, index).every((previous) => previous.lessons.length > 0 && previous.lessons.every((lesson) => completed.includes(lesson.id)))
      const isActive = !isComplete && previousComplete
      const isBoss = /boss|challenge/i.test(chapter.id)
      const state = isComplete ? 'complete' : isActive ? 'active' : 'upcoming'
      return <div className="road-item" key={chapter.id} data-chapter-id={chapter.id}><div className={`road-node ${state} ${isBoss ? 'is-boss' : ''}`}>{isComplete ? <Icon name="check" size={16} /> : String(index + 1).padStart(2, '0')}</div><div className="panel road-card"><div className={`chapter-symbol color-${index % 5}`}><Icon name={chapterIcons[index % chapterIcons.length]} size={20} /></div><div className="road-content"><div className="road-meta"><span>{t.stageLabel} {String(index + 1).padStart(2, '0')}</span></div><h2><MathText text={localizedText(chapter.title, language)} /></h2><p><MathText text={localizedText(chapter.subtitle, language)} /></p><div className="lesson-chips">{chapter.lessons.map((lesson) => <Link key={lesson.id} to={`/m/${moduleId}/lesson/${chapter.id}/${lesson.id}`} className="lesson-chip"><MathText text={localizedText(lesson.title, language)} /> <span><Icon name="arrow" size={13} /></span></Link>)}</div><RoadLevels chapterId={chapter.id} moduleId={moduleId} language={language} /></div></div></div>
    })}</div>
  </>
}


function RoadLevels({ chapterId, moduleId, language }: { chapterId: string; moduleId: string; language: Language }) {
  const data = useAppStore((s) => s.learningData)!
  const levelResults = useAppStore((s) => s.levelResults)
  const levels = chapterLevels(data, chapterId)
  if (!levels.length) return null
  const chapterStars = levels.filter((l) => l.kind !== 'boss').reduce((sum, l) => sum + (levelResults[l.id]?.stars ?? 0), 0)
  const practiceLabels: Record<string, string> = {
    fr: 'Jouer le niveau', ar: 'العب المستوى', en: 'Play level'
  }
  return <div className="road-levels">{levels.map((level) => {
    const result = levelResults[level.id]
    const locked = level.kind === 'boss' && chapterStars < (level.requiredStars ?? 0)
    const label = `${practiceLabels[language]} — ${localizedText(level.title, language)}`
    const node = <span className={`road-level-dot ${level.kind === 'boss' ? 'boss' : ''} ${result && result.stars > 0 ? 'done' : ''} ${locked ? 'locked' : ''}`} aria-hidden="true"><span>{level.kind === 'boss' ? '★' : level.questionIds.length}</span></span>
    const inner = <>{node}<span className="road-level-text"><b><MathText text={localizedText(level.title, language)} /></b><span className="level-stars" aria-label={`${result?.stars ?? 0}/3`}>{[1, 2, 3].map((n) => <span key={n} className={n <= (result?.stars ?? 0) ? '' : 'off'}>★</span>)}</span>{level.kind === 'boss' && <small>{chapterStars}/{(level.requiredStars ? Math.round(level.requiredStars / 0.65) : 0)} ⭐ · {language === 'ar' ? 'مطلوب' : language === 'en' ? 'required' : 'requis'} {level.requiredStars ?? 0}</small>}</span></>
    return locked
      ? <span key={level.id} className="road-level-row locked" aria-disabled="true" title={language === 'ar' ? 'مقفل' : language === 'en' ? 'Locked' : 'Verrouillé'}>{inner}</span>
      : <Link key={level.id} className="road-level-row" to={`/m/${moduleId}/quiz?level=${level.id}`} aria-label={label}>{inner}</Link>
  })}</div>
}

function Courses() {
  const { moduleId: routeModuleId } = useParams()
  useEffect(() => {
    if (routeModuleId === 'physique_03' || routeModuleId === 'physique_04') useAppStore.getState().setCurrentModule(routeModuleId)
  }, [routeModuleId])
  const language = useAppStore((s) => s.language)
  const t = copy[language]
  const moduleId = useAppStore((s) => s.currentModuleId)
  const chapters = useAppStore((s) => s.learningData!.chapters).filter((chapter) => !chapter.moduleId || chapter.moduleId === moduleId)
  return <><SectionHeading eyebrow={t.courseEyebrow} title={t.coursesTitle} subtitle={t.coursesSub} />
        <div className="course-grid">{chapters.map((chapter, i) => <Link className="panel course-card course-card-link" to={`/m/${moduleId}/courses/${chapter.id}`} key={chapter.id}><div className="course-card-top"><div className={`chapter-symbol color-${i % 5}`}><Icon name={chapterIcons[i % chapterIcons.length]} size={20} /></div></div><span className="eyebrow">{t.chapterLabel} {String(i + 1).padStart(2, '0')}</span><h2><MathText text={localizedText(chapter.title, language)} /></h2><p><MathText text={localizedText(chapter.subtitle, language)} /></p><div className="course-bottom"><span>{chapter.lessons.length} {t.lessons.toLowerCase()}</span><span className="round-arrow" aria-hidden="true"><Icon name="arrow" size={15} /></span></div></Link>)}</div>
    <CoursesResources language={language} />
  </>
}

function resourceUrl(fileUrl: string): string {
  if (/^[a-z][a-z\d+.-]*:/i.test(fileUrl)) return fileUrl
  const path = fileUrl.startsWith('/') ? fileUrl : `/${fileUrl}`
  return path.split('/').map((segment) => encodeURIComponent(segment)).join('/')
}

async function resourceExists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD', cache: 'no-store' })
    if (res.ok) {
      const type = (res.headers.get('content-type') ?? '').toLowerCase()
      return !type.includes('text/html')
    }
    if (res.status === 405 || res.status === 403) {
      const get = await fetch(url, { method: 'GET', cache: 'no-store' })
      if (!get.ok) return false
      const type = (get.headers.get('content-type') ?? '').toLowerCase()
      return !type.includes('text/html')
    }
    return false
  } catch {
    return false
  }
}

function showResourceUnavailable(language: Language) {
  document.querySelector('.pdf-fallback')?.remove()
  const message = language === 'ar'
    ? 'الملف قريباً'
    : language === 'en'
      ? 'PDF coming soon'
      : 'Fichier bientôt disponible'
  const modal = document.createElement('div')
  modal.setAttribute('role', 'dialog')
  modal.className = 'pdf-fallback'
  const text = document.createElement('p')
  text.textContent = message
  const close = document.createElement('button')
  close.type = 'button'
  close.textContent = language === 'ar' ? 'إغلاق' : language === 'en' ? 'Close' : 'Fermer'
  close.addEventListener('click', () => modal.remove())
  modal.append(text, close)
  document.body.appendChild(modal)
}

function ResourceAction({ fileUrl, language, className, children }: { fileUrl: string; language: Language; className: string; children: ReactNode }) {
  const url = resourceUrl(fileUrl)
  const [available, setAvailable] = useState<boolean | null>(null)
  useEffect(() => {
    let cancelled = false
    void resourceExists(url).then((ok) => { if (!cancelled) setAvailable(ok) })
    return () => { cancelled = true }
  }, [url])
  if (available === false) {
    return <button type="button" className={className} onClick={() => showResourceUnavailable(language)}>{children}</button>
  }
  return <a className={className} href={url} target="_blank" rel="noopener noreferrer" onClick={(event) => {
    if (available === true) return
    event.preventDefault()
    void resourceExists(url).then((ok) => {
      setAvailable(ok)
      if (ok) {
        const win = window.open(url, '_blank', 'noopener,noreferrer')
        if (win) win.opener = null
      } else {
        showResourceUnavailable(language)
      }
    })
  }}>{children}</a>
}

function CoursesResources({ language }: { language: Language }) {
  const [items, setItems] = useState<Array<{ id: string; chapterId: string; kind: string; title: Record<string, string>; fileUrl: string }>>([])
  const [filter, setFilter] = useState<'all' | 'cours' | 'tdtw' | 'emd'>('all')
  useEffect(() => {
    let cancelled = false
    void fetch('/content/resources.json').then((r) => r.json()).then((v) => { if (!cancelled && Array.isArray(v)) setItems(v) }).catch(() => undefined)
    return () => { cancelled = true }
  }, [])
  if (!items.length) return null
  const labels = {
    all: { fr: 'Tout', ar: 'الكل', en: 'All' },
    cours: { fr: 'Cours', ar: 'الدروس', en: 'Courses' },
    tdtw: { fr: 'TD / TW', ar: 'تمارين', en: 'TD / TW' },
    emd: { fr: 'EMD + Corrigé', ar: 'امتحانات + تصحيح', en: 'EMD + Solutions' },
    resources: { fr: 'Ressources du module', ar: 'موارد الوحدة', en: 'Module resources' }
  } as const
  const visible = items.filter((item) => filter === 'all' ? true : filter === 'cours' ? item.kind === 'cours' : filter === 'tdtw' ? (item.kind === 'td' || item.kind === 'tw') : (item.kind === 'emd' || item.kind === 'emd_corrige'))
  return <section className="panel" style={{ marginTop: 24 }}><span className="eyebrow">{localizedText(labels.resources, language)}</span><div className="leaderboard-filters" role="group" aria-label={localizedText(labels.resources, language)} style={{ marginBottom: 16 }}>{(['all', 'cours', 'tdtw', 'emd'] as const).map((key) => <button type="button" key={key} className={filter === key ? 'active' : ''} onClick={() => setFilter(key)}>{localizedText(labels[key], language)}</button>)}</div><div className="resource-list">{visible.map((item) => {
    return <div className="resource-row" key={item.id}><div style={{ flex: 1, minWidth: 0 }}><b><MathText text={localizedText(item.title, language)} /></b><small>{item.kind.toUpperCase()} · {item.chapterId}</small></div><span className="resource-actions"><ResourceAction fileUrl={item.fileUrl} language={language} className="button button-primary">{localizedText({ fr: 'Ouvrir le PDF', ar: 'افتح PDF', en: 'Open PDF' }, language)}</ResourceAction><ResourceAction fileUrl={item.fileUrl} language={language} className="button button-quiet">{localizedText({ fr: 'Voir la fiche', ar: 'عرض الورقة', en: 'View Sheet' }, language)}</ResourceAction></span></div>
  })}</div></section>
}

function sectionDiagramId(sectionId: string, chapterId: string): DiagramId {
  if (chapterId === 'ch5') {
    return sectionId === 'concept' ? 'wave-propagation' : sectionId === 'formula' ? 'coupled-oscillators' : 'wave-propagation'
  }
  if (chapterId === 'ch4') {
    return sectionId === 'concept' ? 'coupled-oscillators' : sectionId === 'formula' ? 'torsion-pendulum' : 'coupled-oscillators'
  }
  if (chapterId === 'ch3') {
    return sectionId === 'concept' ? 'resonance-curves' : sectionId === 'formula' ? 'mass-spring-damper' : 'resonance-curves'
  }
  if (chapterId === 'ch2') {
    return sectionId === 'concept' ? 'damping-regimes' : sectionId === 'formula' ? 'mass-spring-damper' : 'damping-regimes'
  }
  return sectionId === 'concept' ? 'mass-spring-damper' : sectionId === 'formula' ? 'simple-pendulum' : 'mass-spring-damper'
}

function getSectionContent(sectionId: string, chapter: { id: string; title: LanguageMap; subtitle: LanguageMap }, lesson: { title: LanguageMap; summary: LanguageMap; formula?: string }, language: Language): { eyebrow: LanguageMap; title: LanguageMap; description: string | undefined; formula?: string; diagramId: DiagramId } {
  const base = {
    concept: {
      eyebrow: { fr: 'Concept clé', ar: 'المفهوم الأساسي', en: 'Core Concept' },
      title: { fr: 'Définition physique du système', ar: 'تعريف النظام الفيزيائي', en: 'Physical definition of the system' },
    },
    formula: {
      eyebrow: { fr: 'Formulation mathématique', ar: 'الصياغة الرياضية', en: 'Mathematical formulation' },
      title: { fr: 'Dérivation pas à pas', ar: 'الاستنتاج الرياضي خطوة بخطوة', en: 'Step-by-step derivation' },
    },
    intuition: {
      eyebrow: { fr: 'Intuition physique', ar: 'التصور الفيزيائي', en: 'Physical intuition' },
      title: { fr: 'Interprétation et pièges', ar: 'التفسير والفخاخ الشائعة', en: 'Interpretation and common traps' },
    },
  }[sectionId]
  const desc = {
    concept: language === 'ar' ? `نظام فيزيائي:${' '}${localizedText(chapter.title, language)}. ${localizedText(chapter.subtitle, language)}.` : language === 'en' ? `Physical system: ${localizedText(chapter.title, language)}. ${localizedText(chapter.subtitle, language)}.` : `Système physique : ${localizedText(chapter.title, language)}. ${localizedText(chapter.subtitle, language)}.` ,
    formula: language === 'ar' ? `الطاقات Ec و Ep، لاغرانجيان L = Ec − Ep، ومعادلة أويلر–لاغرانج والمعادلة التفاضلية النهائية.` : language === 'en' ? `Energies Ec and Ep, Lagrangian L = Ec − Ep, Euler–Lagrange equation, final differential equation.` : `Énergies Ec et Ep, lagrangien L = Ec − Ep, équation d’Euler–Lagrange, équation différentielle finale.` ,
    intuition: language === 'ar' ? `تبادل الطاقة بين Ec و Ep، الطاقة الكلية Em = Ec + Ep ثابتة، رسم x(t) ضد v(f), الفخاخ الشائعة في الامتحان.` : language === 'en' ? `Energy exchange between Ec and Ep, total mechanical energy Em = Ec + Ep = const, x(t) vs v(t) graph, common exam traps.` : `Échange entre Ec et Ep, énergie mécanique totale Em = Ec + Ep = const, graphe x(t) vs v(t), pièges d’examen fréquents.` ,
  }[sectionId]
  const formula = {
    concept: undefined,
    formula: lesson.formula ? `\\[${lesson.formula}\\]` : undefined,
    intuition: language === 'ar' ? `\\[E_m = E_c + E_p = \\text{const}\\]` : language === 'en' ? `\\[E_m = E_c + E_p = \\text{const}\\]` : `\\[E_m = E_c + E_p = \\text{const}\\]`,
  }[sectionId]
  return { ...base, description: desc, formula, diagramId: sectionDiagramId(sectionId, chapter.id) } as { eyebrow: LanguageMap; title: LanguageMap; description: string | undefined; formula?: string; diagramId: DiagramId }
}

const CHAPTER_SECTIONS = [
  { id: 'concept', fr: 'Concept clé', ar: 'المفهوم الأساسي', en: 'Core Concept' },
  { id: 'formula', fr: 'Formulation mathématique', ar: 'الصياغة الرياضية', en: 'Mathematical Formulation' },
  { id: 'intuition', fr: 'Intuition physique', ar: 'التصور الفيزيائي', en: 'Physical Intuition' }
]

function ChapterStudy() {
  const { moduleId, chapterId } = useParams()
  const language = useAppStore((s) => s.language)
  const data = useAppStore((s) => s.learningData)!
  const chapter = data.chapters.find((item) => item.id === chapterId)
  const [tab, setTab] = useState<'lesson' | 'formula' | 'td' | 'emd'>('lesson')
  const [resources, setResources] = useState<Array<{ id: string; chapterId: string; kind: string; title: { fr?: string; ar?: string; en?: string }; fileUrl: string }>>([])
  const [studiedActiveSection, setStudiedActiveSection] = useState<string>('concept')
  const sections = CHAPTER_SECTIONS
  useEffect(() => {
    let cancelled = false
    void fetch('/content/resources.json').then((response) => response.json()).then((items) => {
      if (!cancelled && Array.isArray(items)) setResources(items)
    }).catch(() => {
      if (!cancelled) setResources([])
    })
    return () => { cancelled = true }
  }, [])
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setStudiedActiveSection(entry.target.id)
      })
    }, { rootMargin: '-20% 0% -60% 0%', threshold: 0 })
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [sections])
  if (!chapter) return <Navigate to={`/m/${moduleId}/courses`} replace />
  const tabs = {
    fr: ['Leçon illustrée', 'Formules', 'TD / TW', 'EMD & corrigé'],
    ar: ['درس مصور', 'الصيغ', 'TD / TW', 'EMD والتصحيح'],
    en: ['Illustrated Lesson', 'Formula Sheet', 'TD / TW', 'EMD & Solutions']
  }[language]
  const tabsIds = ['lesson', 'formula', 'td', 'emd'] as const
  const lesson = chapter.lessons[0]
  const sectionContents = sections.map((s) => getSectionContent(s.id, chapter, lesson, language))
  const chapterResources = resources.filter((item) => item.chapterId === chapterId)
  const listed = tab === 'td'
    ? chapterResources.filter((item) => item.kind === 'td' || item.kind === 'tw' || item.kind === 'cours')
    : chapterResources.filter((item) => item.kind === 'emd' || item.kind === 'emd_corrige')
  const emptyCopy = language === 'ar' ? 'لا توجد مصادر موثقة لهذا التبويب بعد.' : language === 'en' ? 'No verified sources are listed for this tab yet.' : 'Aucune source vérifiée n’est listée pour cet onglet.'

  const sectionElements = sectionContents.map((content, si) => (
    <article className="panel study-card" id={sections[si].id} key={sections[si].id}>
      <span className="eyebrow">{localizedText(content.eyebrow, language)}</span>
      <h2><MathText text={localizedText(content.title, language)} /></h2>
      <Diagram id={content.diagramId} language={language} constrained />
      <p>{content.description}</p>
      {content.formula && <MathText text={content.formula} displayStyle />}
      <p className="lesson-caveat">{language === 'ar' ? 'محتوى تعليمي توضيحي؛ يُرجى التحقق منه بالرجوع إلى المراجع الرسمية للمقرر.' : language === 'en' ? 'Illustrative educational content; please verify with official course materials.' : 'Contenu illustratif à titre éducatif ; vérifiez avec les supports officiels du cours.'}</p>
    </article>
  ))

  return (
    <>
      <Link to={`/m/${moduleId}/courses`} className="back-link"><Icon name="back" size={15} />{copy[language].courses}</Link>
      <SectionHeading eyebrow={localizedText(chapter.title, language)} title={localizedText(chapter.subtitle, language)} />
      <div className="study-tabs" role="tablist">
        {tabs.map((title, index) => (
          <button
            type="button"
            role="tab"
            aria-selected={tab === tabsIds[index]}
            className={tab === tabsIds[index] ? 'active' : ''}
            key={tabsIds[index]}
            onClick={() => setTab(tabsIds[index])}
          >
            {title}
          </button>
        ))}
      </div>
      {tab === 'lesson' ? (
        <div className="study-layout">
          <aside className="study-rail">
            <b>{language === 'ar' ? 'المحتوى' : language === 'en' ? 'Contents' : 'Sommaire'}</b>
            {sections.map((section) => (
              <a
                href={`#${section.id}`}
                key={section.id}
                className={studiedActiveSection === section.id ? 'active' : ''}
                onClick={() => setStudiedActiveSection(section.id)}
              >
                {localizedText(section, language)}
              </a>
            ))}
          </aside>
          <div className="study-sections">{sectionElements}</div>
        </div>
      ) : tab === 'formula' ? (
        <section className="panel formula-sheet">
          {chapter.lessons.map((lesson) => lesson.formula && (
            <article key={lesson.id}>
              <h2>{localizedText(lesson.title, language)}</h2>
              <MathText text={`\\[${lesson.formula}\\]`} />
            </article>
          ))}
        </section>
      ) : (
        <section className="panel resource-tab">
          <h2>{tabs[tabsIds.indexOf(tab)]}</h2>
          {listed.length === 0 ? <p>{emptyCopy}</p> : (
            <ul className="resource-list">
              {listed.map((item) => {
                return (
                  <li key={item.id}>
                    <span className="resource-title"><MathText text={localizedText(item.title, language)} /></span>
                    <small>{item.kind}</small>
                    <span className="resource-actions"><ResourceAction fileUrl={item.fileUrl} language={language} className="button button-primary">{language === 'ar' ? 'افتح PDF' : language === 'en' ? 'Open PDF' : 'Ouvrir le PDF'}</ResourceAction><ResourceAction fileUrl={item.fileUrl} language={language} className="button button-quiet">{language === 'ar' ? 'عرض الورقة' : language === 'en' ? 'View Sheet' : 'Voir la fiche'}</ResourceAction></span>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      )}
      <Link className="button button-primary study-practice" to={`/m/${moduleId}/quiz?level=${(chapterLevels(data, chapter.id).find((l) => !useAppStore.getState().levelResults[l.id]?.stars) ?? chapterLevels(data, chapter.id)[0])?.id ?? ''}`}>
        {language === 'ar' ? 'تدرب هاذا الفصل في المسار' : language === 'en' ? 'Practice this chapter on the Road' : 'Pratiquer ce chapitre sur le parcours'}
      </Link>
    </>
  )
}

function LessonPage() {
  const { chapterId, lessonId, moduleId } = useParams()
  const language = useAppStore((s) => s.language)
  const data = useAppStore((s) => s.learningData)!
  const chapter = data.chapters.find((item) => item.id === chapterId)
  const lesson = chapter?.lessons.find((item) => item.id === lessonId)
  const completeLesson = useAppStore((s) => s.completeLesson)
  const completed = useAppStore((s) => s.completedLessons)
  const t = copy[language]
  const coursesPath = `/m/${moduleId ?? useAppStore.getState().currentModuleId}/courses`
  if (!chapter || !lesson) return <Navigate to={coursesPath} replace />
  const isDone = completed.includes(lesson.id)
  return <><Link to={coursesPath} className="back-link"><Icon name="back" size={15} />{t.courses}</Link><SectionHeading eyebrow={localizedText(chapter.title, language)} title={localizedText(lesson.title, language)} subtitle={localizedText(chapter.subtitle, language)} />
    <article className="panel lesson-panel"><div className="lesson-callout"><Icon name="info" size={16} /><b>{t.review}</b></div><p><MathText text={localizedText(lesson.summary, language)} /></p>{lesson.formula && <div className="formula-block"><span className="eyebrow">{t.formulaReference}</span><MathText className="lesson-formula" text={`\\[${lesson.formula}\\]`} /></div>}<p className="lesson-caveat">{t.lessonCaveat}</p><button className="button button-primary" disabled={isDone} onClick={() => completeLesson(lesson.id)}>{isDone ? <><Icon name="check" size={15} /> {t.solved}</> : t.solved}</button></article>
  </>
}

function Quiz() {
  const { moduleId: routeModuleId } = useParams()
  useEffect(() => {
    if (routeModuleId === 'physique_03' || routeModuleId === 'physique_04') useAppStore.getState().setCurrentModule(routeModuleId)
  }, [routeModuleId])
  const language = useAppStore((s) => s.language)
  const storedModuleId = useAppStore((s) => s.currentModuleId)
  const moduleId = routeModuleId === 'physique_03' || routeModuleId === 'physique_04' ? routeModuleId : storedModuleId
  const [searchParams] = useSearchParams()
  const levelId = searchParams.get('level') ?? ''
  const learningData = useAppStore((s) => s.learningData)!
  const level = useMemo(() => getLevel(learningData, levelId) ?? null, [learningData, levelId])
  const chapterFilter = searchParams.get('chapter')
  const allQuestionsRaw = useAppStore((s) => s.learningData!.questions)
  const allQuestions = useMemo(
    () => allQuestionsRaw.filter((item) => !item.moduleId || item.moduleId === moduleId),
    [allQuestionsRaw, moduleId]
  )
  const scoped = useMemo(() => level ? allQuestions.filter((item) => level.questionIds.includes(item.id))
    : chapterFilter ? allQuestions.filter((item) => item.chapterId === chapterFilter)
    : allQuestions, [allQuestions, level, chapterFilter])
  const questions = useMemo(() => scoped.flatMap((item) => item.type === 'multi_step' && item.steps
    ? item.steps.map((step) => ({ ...item, id: `${item.id}#${step.id}`, prompt: step.prompt, choices: step.choices, answer: step.answer, explanation: step.explanation, type: 'choice' as const, steps: undefined }))
    : [item]), [scoped])
  const [attemptId, setAttemptId] = useState(0)
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([])
  const questionsRef = useRef(questions)
  const levelRef = useRef(level)
  const initializedAttemptRef = useRef('')
  const [initializedSessionKey, setInitializedSessionKey] = useState('')
  const attemptKey = `${levelId}-${attemptId}`
  const sessionKey = `${moduleId}:${chapterFilter ?? ''}:${attemptKey}`
  const awardPoints = useAppStore((s) => s.awardPoints)
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [xpGain, setXpGain] = useState(0)
  const [completionError, setCompletionError] = useState('')
  const [equationResult, setEquationResult] = useState<{ correct: boolean; missing: string[]; extra: string[] } | null>(null)
  const [challengeToast, setChallengeToast] = useState('')
  const targetTimeSec = level?.targetTimeSec ?? 600
  const [remaining, setRemaining] = useState(targetTimeSec)
  const startedAt = useRef(Date.now())
  const finishedRef = useRef(false)
  const finishRef = useRef<() => void>(() => undefined)
  const t = copy[language]
  const question = shuffledQuestions[index]
  const targetTimeRef = useRef(targetTimeSec)
  useLayoutEffect(() => {
    questionsRef.current = questions
    levelRef.current = level
    targetTimeRef.current = targetTimeSec
  }, [questions, level, targetTimeSec])
  const initializeAttempt = useCallback((key: string) => {
    if (initializedAttemptRef.current === key) return
    initializedAttemptRef.current = key
    setShuffledQuestions(prepareQuizQuestions(questionsRef.current, levelRef.current))
    setInitializedSessionKey(key)
    setIndex(0)
    setChoice(null)
    setAnswered(false)
    setScore(0)
    setFinished(false)
    setXpGain(0)
    setEquationResult(null)
    setChallengeToast('')
    setCompletionError('')
    startedAt.current = Date.now()
    setRemaining(targetTimeRef.current)
    finishedRef.current = false
  }, [])
  const elapsedSec = Math.max(1, Math.round((Date.now() - startedAt.current) / 1000))
  const finish = () => {
    if (finishedRef.current) return
    finishedRef.current = true
    const totalSec = Math.max(1, Math.round((Date.now() - startedAt.current) / 1000))
    const pct = shuffledQuestions.length ? (score / shuffledQuestions.length) * 100 : 0
    const stars = starsForScore(pct, totalSec, targetTimeSec)
    if (level) useAppStore.getState().recordLevelResult(level.id, { stars, bestScorePercent: pct, bestTimeSec: totalSec })
    void useAuthStore.getState().submitLevel(level?.id ?? 'focus-session', stars, pct, totalSec, moduleId)
      .then((gain) => {
        awardPoints(gain)
        setXpGain(gain)
      })
      .catch((error: unknown) => {
        console.error('Failed to save quiz XP and stars:', error)
        setCompletionError(t.xpWriteError)
      })
    setFinished(true)
  }
  finishRef.current = finish
  useEffect(() => {
    initializeAttempt(sessionKey)
  }, [initializeAttempt, sessionKey])
  useEffect(() => {
    let hiddenAt = 0
    const onVis = () => {
      if (document.hidden) hiddenAt = Date.now()
      else if (hiddenAt) { startedAt.current += Date.now() - hiddenAt; hiddenAt = 0 }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])
  useEffect(() => {
    const id = window.setInterval(() => {
      const left = Math.max(0, targetTimeSec - Math.floor((Date.now() - startedAt.current) / 1000))
      setRemaining(left)
      if (left === 0) finishRef.current()
    }, 250)
    return () => window.clearInterval(id)
  }, [targetTimeSec])
  const next = () => {
    if (index + 1 >= shuffledQuestions.length) finish()
    else { setIndex(index + 1); setChoice(null); setAnswered(false) }
  }
  const retry = () => {
    const nextAttemptId = attemptId + 1
    initializeAttempt(`${moduleId}:${chapterFilter ?? ''}:${levelId}-${nextAttemptId}`)
    setAttemptId(nextAttemptId)
  }
  const clock = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
  if (initializedSessionKey !== sessionKey) return null
  if (finished || shuffledQuestions.length === 0) {
    const stars = starsForScore(shuffledQuestions.length ? (score / shuffledQuestions.length) * 100 : 0, elapsedSec, targetTimeSec)
    const challenge = buildChallengeCard({
      language,
      displayName: useAppStore.getState().displayName,
      group: useAuthStore.getState().profile?.group ?? 'Groupe 01',
      levelTitle: localizedText(useAppStore.getState().learningData!.chapters.find((chapter) => chapter.id === question?.chapterId)?.title, language),
      stars,
      bestTimeSec: elapsedSec,
      siteUrl: import.meta.env.VITE_PUBLIC_URL || window.location.origin
    })
    const share = async () => {
      if (navigator.share) await navigator.share({ title: 'ENSH Physique', text: challenge })
      else await navigator.clipboard?.writeText(challenge)
      setChallengeToast(t.challengeCopied)
    }
    return <section className="panel result-card"><div className="result-symbol"><Icon name="star" size={38} /></div><span className="eyebrow">{t.focus}</span><h1>{t.result}</h1><p>{score} / {shuffledQuestions.length} · +{xpGain} XP</p>{completionError && <p role="alert">{completionError}</p>}<div className="result-actions"><Link to={`/m/${moduleId}/courses`} className="button button-primary">{t.courses}</Link><button type="button" className="button button-quiet" onClick={retry}>{t.retry}</button><button type="button" className="button button-quiet" onClick={() => void share()}>{t.challengeFriend}</button></div>{challengeToast && <div className="challenge-toast" role="status">{challengeToast}</div>}</section>
  }
  return <><SectionHeading eyebrow={t.focusEyebrow} title={t.focus} subtitle={t.focusSub} />
    <section className="panel quiz-panel"><div className="quiz-toprow"><Link className="button button-quiet" to={`/m/${moduleId}/road`} onClick={(event) => { if ((index > 0 || answered) && !window.confirm(t.exitConfirm)) event.preventDefault() }}>{t.exit}</Link><details className="formula-drawer"><summary aria-label="f(x)">f(x)</summary><div>{useAppStore.getState().learningData!.chapters.find((chapter) => chapter.id === question.chapterId)?.lessons.filter((lesson) => lesson.formula).map((lesson) => <div key={lesson.id}><b><MathText text={localizedText(lesson.title, language)} /></b><MathText text={`\\[${lesson.formula}\\]`} /></div>)}</div></details></div><div className="quiz-progress"><span>{t.question} {index + 1} / {shuffledQuestions.length}</span><div className="progress-track"><span style={{ width: `${(index / shuffledQuestions.length) * 100}%` }} /></div><span className="quiz-timer"><Icon name="timer" size={14} /> {clock}</span></div>
      <div className="quiz-chapter">{localizedText(useAppStore.getState().learningData!.chapters.find((c) => c.id === question.chapterId)?.title, language)}</div>
      <Diagram id={(question.diagramId as DiagramId | undefined) ?? diagramForLesson(useAppStore.getState().learningData!.chapters.find((c) => c.id === question.chapterId)?.lessons[0]?.id ?? '', question.chapterId)} language={language} />
      <h2><MathText text={localizedText(question.prompt, language)} /></h2>{question.type === 'equation_builder' ? <EquationBuilder language={language} chips={[...(question.chipPool ?? []), ...(question.distractors ?? [])]} acceptedAnswers={question.acceptedAnswers ?? []} disabled={answered} onValidate={(result) => { setEquationResult(result); setAnswered(true); setChoice(result.correct ? question.answer : -1); if (result.correct) setScore(score + 1) }} /> : <div className="choice-list">{question.choices.map((item, displayIdx) => { const origIdx = displayIdx; return <button disabled={answered} key={`${question.id}-${origIdx}`} onClick={() => setChoice(origIdx)} className={`choice ${choice === origIdx ? 'selected' : ''} ${answered && origIdx === question.answer ? 'correct' : ''} ${answered && choice === origIdx && origIdx !== question.answer ? 'incorrect' : ''}`}><span className="choice-letter">{String.fromCharCode(65 + displayIdx)}</span><span className="choice-content"><MathText text={localizedText(item, language)} displayStyle /></span></button> })}</div>}
      {answered && <div className="answer-explanation"><b>{t.explanation}</b>{equationResult && !equationResult.correct && <p>{language === 'ar' ? 'تحقق من المعاملات والإشارات والحدود الناقصة أو الزائدة.' : language === 'en' ? 'Check coefficients, signs, and any missing or extra terms.' : 'Vérifiez les coefficients, les signes et les termes manquants ou en trop.'}</p>}<p><MathText text={localizedText(question.explanation, language)} /></p></div>}
      <div className="quiz-actions">{!answered ? (question.type === 'equation_builder' ? null : <button className="button button-primary" disabled={choice === null} onClick={() => { if (choice !== null) { setAnswered(true); if (choice === question.answer) setScore(score + 1) } }}>{t.answer}</button>) : <button className="button button-primary" onClick={() => { setEquationResult(null); next() }}>{index + 1 === shuffledQuestions.length ? t.done : t.next}<Icon name="arrow" size={15} /></button>}</div>
    </section>
  </>
}

function Leaderboard() {
  const t = copy[useAppStore((s) => s.language)]
  const language = useAppStore((s) => s.language)
  const authUser = useAuthStore((s) => s.user)
  const authLoading = useAuthStore((s) => s.loading)
  const profile = useAuthStore((s) => s.profile)
  const [scores, setScores] = useState<Array<{ uid: string; name: string; group: string; points: number; accuracy: number; stars: number; xpByModule: Record<string, number> }>>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<'all' | 'group'>('all')
  const [selectedGroup, setSelectedGroup] = useState(profile?.group ?? 'Groupe 01')
  const [standings, setStandings] = useState<'overall' | 'physique_03' | 'physique_04'>('overall')
  const authUid = authUser?.uid
  useEffect(() => {
    if (authLoading) return
    let cancelled = false
    if (!authUid) {
      setScores([])
      setError('')
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    const load = async () => {
      try {
        const snapshot = await getDocs(query(collection(firestore, 'users'), orderBy('xp', 'desc'), limit(50)))
        const entriesByUid = new Map<string, { uid: string; name: string; group: string; points: number; accuracy: number; stars: number; xpByModule: Record<string, number> }>()
        snapshot.docs.forEach((item) => {
          const data = item.data()
          const points = Number(data.xp ?? 0)
          entriesByUid.set(item.id, {
            uid: item.id,
            name: String(data.name ?? data.displayName ?? (language === 'ar' ? 'طالب' : language === 'en' ? 'Student' : 'Élève')).trim(),
            group: String(data.group ?? ''),
            points,
            accuracy: Number(data.accuracy ?? 0),
            stars: Number(data.stars ?? 0),
            xpByModule: (data.xpByModule as Record<string, number> | undefined) ?? { physique_03: points, physique_04: 0 }
          })
        })
        const entries = Array.from(entriesByUid.values())
        if (!cancelled) setScores(entries)
      } catch (loadError) {
        console.error('Failed to load leaderboard:', loadError)
        if (!cancelled) {
          setScores([])
          setError(language === 'ar' ? 'تعذر تحميل الترتيب. حاول مرة أخرى.' : language === 'en' ? 'Unable to load rankings. Please try again.' : 'Impossible de charger le classement. Réessayez.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    void load()
    return () => { cancelled = true }
  }, [authUid, authLoading, language])
  useEffect(() => {
    if (profile?.group) setSelectedGroup(profile.group)
  }, [profile?.group])
  const standingsScores = standings === 'overall'
    ? scores
    : scores.map((entry) => ({ ...entry, points: Number(entry.xpByModule[standings] ?? 0) })).filter((entry) => entry.points > 0)
  const visible = [...(filter === 'group' ? standingsScores.filter((entry) => entry.group === selectedGroup) : standingsScores)].sort((a, b) => b.points - a.points || b.stars - a.stars || b.accuracy - a.accuracy)
  const groups = Array.from({ length: 8 }, (_, index) => `Groupe ${String(index + 1).padStart(2, '0')}`)
  return <section className="leaderboard-shell relative z-10 bg-[#070d19]/80 backdrop-blur-md border border-white/10 rounded-2xl p-5 md:p-6">
    <SectionHeading eyebrow={t.community} title={t.leaderboardTitle} subtitle={t.leaderboardSub} />
    <div className="leaderboard-toolbar">
      <div className="leaderboard-filters leaderboard-category-filters" role="group" aria-label={language === 'ar' ? 'المادة' : language === 'en' ? 'Subject' : 'Matière'}>
        <button type="button" className={standings === 'overall' ? 'active' : ''} onClick={() => setStandings('overall')}>{language === 'ar' ? 'المجموع' : language === 'en' ? 'Overall' : 'Global'}</button>
        <button type="button" className={standings === 'physique_03' ? 'active' : ''} onClick={() => setStandings('physique_03')}>Physique 03</button>
        <button type="button" disabled aria-disabled="true">{language === 'ar' ? 'فيزياء 04 · قريباً' : language === 'en' ? 'Physique 04 · Coming soon' : 'Physique 04 · Bientôt'}</button>
      </div>
      <div className="leaderboard-group-controls">
        <div className="leaderboard-filters leaderboard-cohort-filters" role="group" aria-label={language === 'ar' ? 'المجموعة' : language === 'en' ? 'Cohort' : 'Cohorte'}>
          <button type="button" className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>{language === 'ar' ? 'كل الدفعة' : language === 'en' ? 'All Cohort' : 'Toute la cohorte'}</button>
          <button type="button" className={filter === 'group' ? 'active' : ''} onClick={() => setFilter('group')}>{language === 'ar' ? 'فوجي' : language === 'en' ? 'By Group' : 'Par groupe'}</button>
        </div>
        {filter === 'group' && <select aria-label={language === 'ar' ? 'اختر المجموعة' : language === 'en' ? 'Select group' : 'Choisir un groupe'} value={selectedGroup} onChange={(event) => setSelectedGroup(event.target.value)}>
          {groups.map((group) => <option key={group} value={group}>{group}</option>)}
        </select>}
      </div>
    </div>
    <section className="leaderboard-panel">
      <div className="leaderboard-head"><span>{language === 'ar' ? 'المرتبة' : language === 'en' ? 'Rank' : 'Rang'}</span><span>{language === 'ar' ? 'الطالب' : language === 'en' ? 'Name' : 'Nom'}</span><span>{language === 'ar' ? 'المجموعة' : language === 'en' ? 'Group' : 'Groupe'}</span><span>XP</span></div>
      {loading ? <div className="leaderboard-skeleton" role="status" aria-label={language === 'ar' ? 'جارٍ التحميل' : language === 'en' ? 'Loading' : 'Chargement'} /> : error ? <div className="leaderboard-empty" role="alert">{error}</div> : !authUser ? <div className="leaderboard-empty">{language === 'ar' ? 'سجّل الدخول لعرض الترتيب.' : language === 'en' ? 'Sign in to view the leaderboard.' : 'Connectez-vous pour voir le classement.'}</div> : visible.length === 0 ? <div className="leaderboard-empty">{language === 'ar' ? 'لا توجد نتائج بعد.' : language === 'en' ? 'No scores yet.' : 'Aucun score pour le moment.'}</div> : visible.map((entry, index) => <div className={`leader-row ${entry.uid === authUser.uid ? 'my-rank' : ''}`} key={entry.uid}>
        <span className="rank-number">{String(index + 1).padStart(2, '0')}</span>
        <div className="leader-name"><span className="avatar purple">{(entry.name?.trim().charAt(0) || '?').toUpperCase()}</span><b>{entry.name || (language === 'ar' ? 'طالب' : language === 'en' ? 'Student' : 'Élève')}{entry.uid === authUser.uid && <small>{language === 'ar' ? 'أنت' : language === 'en' ? 'YOU' : 'TOI'}</small>}</b></div>
        <span className="leader-group">{entry.group || '—'}</span>
        <strong>{entry.points} <small>XP</small></strong>
      </div>)}
    </section>
  </section>
}

function Profile() {
  const language = useAppStore((s) => s.language)
  const t = copy[language]
  const theme = useAppStore((s) => s.theme)
  const setTheme = useAppStore((s) => s.setTheme)
  const backgroundMode = useAppStore((s) => s.backgroundMode)
  const setBackgroundMode = useAppStore((s) => s.setBackgroundMode)
  const name = useAppStore((s) => s.displayName)
  const setName = useAppStore((s) => s.setDisplayName)
  const points = useAppStore((s) => s.points)
  const completed = useAppStore((s) => s.completedLessons)
  const authUser = useAuthStore((s) => s.user)
  const profile = useAuthStore((s) => s.profile)
  const [draft, setDraft] = useState(profile?.name || authUser?.displayName || name)
  const [accountPassword, setAccountPassword] = useState('')
  const [accountNewPassword, setAccountNewPassword] = useState('')
  const [accountNotice, setAccountNotice] = useState('')
  return <>
    <SectionHeading eyebrow={t.profileEyebrow} title={t.profileTitle} subtitle={t.settingsIntro} />
    <div className="profile-grid">
      <section className="panel profile-card">
        <div className="profile-avatar"><Icon name="star" size={28} /></div>
        <span className="eyebrow">{t.student}</span>
        <h2>{profile?.name || authUser?.displayName || name}</h2>
        <div className="profile-stats"><div><b>{points}</b><small>XP</small></div><div><b>{completed.length}</b><small>{t.solved}</small></div></div>
        {profile && <div className="profile-private"><span className="profile-private-line">{profile.email}</span><span className="profile-private-line">{profile.group}</span></div>}
      </section>
      <section className="panel settings-card">
        <span className="eyebrow">{t.preferences}</span>
        <h2>{t.profileTitle}</h2>
        <label className="field-label" htmlFor="displayName">{t.name}</label>
        <div className="name-form"><input id="displayName" value={draft} maxLength={30} onChange={(event) => setDraft(event.target.value)} /><button className="button button-primary" onClick={() => setName(draft)}>{t.save}</button></div>
        <div className="settings-control"><label htmlFor="profile-theme">{t.theme}</label><button id="profile-theme" className="theme-toggle profile-theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />{theme === 'dark' ? t.dark : t.light}</button></div>
        <div className="settings-control"><label htmlFor="profile-background">{t.background}</label><select id="profile-background" value={backgroundMode} onChange={(event) => { const mode = event.target.value; if (mode === 'full' || mode === 'calm' || mode === 'off') setBackgroundMode(mode) }}><option value="full">{t.full}</option><option value="calm">{t.calm}</option><option value="off">{t.off}</option></select><small className="background-hint">{t.backgroundHint}</small></div>
        <div className="settings-note"><Icon name="language" size={17} /><div><b>{t.languageName}</b><small>{language === 'fr' ? 'Français' : language === 'ar' ? 'العربية' : 'English'} · {t.threeLanguages}</small></div><div className="language-menu profile-language-menu">{(['ar', 'fr', 'en'] as const).map((item) => <button key={item} type="button" className={language === item ? 'active' : ''} onClick={() => useAppStore.getState().setLanguage(item)} lang={item}>{item.toUpperCase()}</button>)}</div></div>
        {authUser ? <div className="account-actions">
          <div className="account-password-section">
            <label htmlFor="account-password">{t.currentPassword}</label><input id="account-password" type="password" autoComplete="current-password" value={accountPassword} onChange={(event) => setAccountPassword(event.target.value)} />
            <label htmlFor="account-new-password">{t.newPassword}</label><input id="account-new-password" type="password" autoComplete="new-password" value={accountNewPassword} onChange={(event) => setAccountNewPassword(event.target.value)} />
            <button className="button button-quiet" type="button" onClick={() => void useAuthStore.getState().changePassword(accountPassword, accountNewPassword).then(() => { setAccountNotice(t.updated); setAccountNewPassword('') }).catch((error: unknown) => { console.error('Password update failed:', error); setAccountNotice(t.reauth) })}>{t.changePassword}</button>
          </div>
          <div className="profile-actions-row">
            <div className="profile-quick-links">{useAuthStore.getState().isAdmin && <Link className="button button-quiet" to="/admin">{t.admin}</Link>}</div>
            <button className="button button-quiet" type="button" onClick={() => void useAuthStore.getState().logout()}>{t.logout}</button>
            <button className="button button-destructive" type="button" onClick={() => void useAuthStore.getState().deleteAccount(accountPassword).then(() => setAccountNotice(t.accountDeleted)).catch((error: unknown) => { console.error('Account deletion failed:', error); setAccountNotice(t.passwordRequired) })}>{t.deleteAccount}</button>
          </div>
          {accountNotice && <small role="status">{accountNotice}</small>}
        </div> : <Link className="button button-primary full-button" to="/login">{t.login}</Link>}
      </section>
    </div>
  </>
}

function Admin() {
  const language = useAppStore((s) => s.language)
  const t = copy[language]
  const data = useAppStore((s) => s.learningData)!
  const replaceData = useAppStore((s) => s.replaceData)
  const isAdmin = useAuthStore((s) => s.isAdmin)
  const authUser = useAuthStore((s) => s.user)
  const [pinConfirmed, setPinConfirmed] = useState(false)
  const [pin, setPin] = useState('')
  const [notice, setNotice] = useState('')
  const [adminModule, setAdminModule] = useState<'physique_03' | 'physique_04'>('physique_03')
  const exportContent = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url; anchor.download = 'physique-2cps-content.json'; anchor.click()
    URL.revokeObjectURL(url)
  }
  const importContent = async (file?: File) => {
    if (!file) return
    try { await replaceData(parseLearningData(await file.text())); setNotice(t.importOk) }
    catch { setNotice(t.importError) }
  }
  if (!authUser || !isAdmin) return <><SectionHeading eyebrow="ADMINISTRATION" title={t.adminTitle} subtitle={t.adminSub} /><section className="panel admin-lock"><div className="lock-icon"><Icon name="lock" size={22} /></div><h2>{t.locked}</h2><p>Cette zone exige un compte professeur avec le claim Firebase <b>admin</b>.</p><Link className="button button-primary" to="/login">{t.login}<Icon name="arrow" size={15} /></Link></section></>
  if (!pinConfirmed) return <><SectionHeading eyebrow="ADMINISTRATION" title={t.adminTitle} subtitle={t.adminSub} /><section className="panel admin-lock"><div className="lock-icon"><Icon name="lock" size={22} /></div><h2>Confirmation facultative</h2><label htmlFor="admin-pin">{t.pinLabel}</label><input id="admin-pin" inputMode="numeric" type="password" value={pin} onChange={(e) => setPin(e.target.value)} /><button className="button button-primary" onClick={() => setPinConfirmed(pin.length === 0 || pin === '2468')}>Continuer</button>{notice && <small>{notice}</small>}</section></>
  return <><SectionHeading eyebrow="ADMINISTRATION" title={t.adminTitle} subtitle={t.adminSub} /><div className="leaderboard-filters admin-module-switcher" role="group" aria-label="Module"><button type="button" className={adminModule === 'physique_03' ? 'active' : ''} onClick={() => setAdminModule('physique_03')}>Physique 03</button><button type="button" disabled aria-disabled="true" onClick={() => setAdminModule('physique_04')}>Physique 04 · {language==='ar'?'قريباً':language==='en'?'Coming soon':'Bientôt disponible'}</button></div><div className="admin-grid"><section className="panel admin-card"><div className="admin-card-icon"><Icon name="book" size={18} /></div><h2>Contenu du module</h2><p>{data.chapters.length} chapitres · {data.chapters.reduce((n, c) => n + c.lessons.length, 0)} leçons · {data.questions.length} questions</p><div className="admin-actions"><button className="button button-primary" onClick={exportContent}>{t.export} <Icon name="download" size={15} /></button><label className="button button-quiet file-label">{t.import}<Icon name="upload" size={15} /><input type="file" accept="application/json,.json" onChange={(e) => void importContent(e.target.files?.[0])} /></label></div>{notice && <div role="status" className="import-notice">{notice}</div>}</section><section className="panel admin-card"><div className="admin-card-icon warn"><Icon name="info" size={18} /></div><h2>Avant de publier</h2><p>Vérifie que chaque ressource et chaque réponse correspond bien au support de cours officiel avant publication.</p><div className="review-count">{data.questions.length} questions · {data.chapters.length} chapitres</div></section></div><AdminQuestionEditor language={language} /><AdminLessonEditor language={language} /></>
}


const SYMBOLS = ['\\omega_0', '\\theta', '\\ddot{x}', '\\dot{\\theta}', '\\frac{a}{b}', '\\sqrt{}', '\\lambda', '\\varphi', '\\alpha', '\\sum', '\\partial', '\\vec{E}', '\\vec{B}', '\\nabla', '\\mu_0', '\\varepsilon_0', '\\ddot q', '\\dot q']

function AdminQuestionEditor({ language }: { language: Language }) {
  const data = useAppStore((s) => s.learningData)!
  const replaceData = useAppStore((s) => s.replaceData)
  const [questionId, setQuestionId] = useState(data.questions[0]?.id ?? '')
  const [draft, setDraft] = useState<Record<string, string>>({})
  const [draftAnswer, setDraftAnswer] = useState<number | null>(null)
  const [draftType, setDraftType] = useState<string | null>(null)
  const [saved, setSaved] = useState('')
  const activeField = useRef<HTMLTextAreaElement | HTMLInputElement | null>(null)
  const question = data.questions.find((q) => q.id === questionId) ?? data.questions[0]
  useEffect(() => { setDraft({}); setDraftAnswer(null); setDraftType(null) }, [questionId])
  if (!question) return null
  const get = (key: string, fallback: string) => (key in draft ? draft[key] : fallback)
  const prompt = {
    fr: get('pfr', question.prompt.fr ?? ''),
    ar: get('par', question.prompt.ar ?? ''),
    en: get('pen', question.prompt.en ?? '')
  }
  const expl = {
    fr: get('efr', question.explanation.fr ?? ''),
    ar: get('ear', question.explanation.ar ?? ''),
    en: get('een', question.explanation.en ?? '')
  }
  const choiceText = (i: number, lang: 'fr' | 'ar' | 'en') => get(`c${i}${lang}`, question.choices[i]?.[lang] ?? '')
  const insertSymbol = (sym: string) => {
    const el = activeField.current
    if (!el) return
    const start = el.selectionStart ?? el.value.length
    const end = el.selectionEnd ?? el.value.length
    const next = el.value.slice(0, start) + sym + el.value.slice(end)
    el.value = next
    el.dispatchEvent(new Event('input', { bubbles: true }))
    el.focus()
    el.setSelectionRange(start + sym.length, start + sym.length)
    // Sync React state through the field key recorded on the element.
    const key = (el as HTMLTextAreaElement).dataset.fieldKey
    if (key) setDraft((d) => ({ ...d, [key]: next }))
  }
  const effAnswer = draftAnswer ?? question.answer
  const effType = (draftType ?? question.type ?? 'choice') as 'choice' | 'true_false' | 'equation_builder' | 'multi_step'
  const save = async () => {
    const updated = data.questions.map((q) => {
      if (q.id !== question.id) return q
      let choices = q.choices.map((c, i) => ({ fr: get(`c${i}fr`, c.fr ?? ''), ar: get(`c${i}ar`, c.ar ?? ''), en: get(`c${i}en`, c.en ?? '') }))
      if (effType === 'true_false') choices = choices.slice(0, 2)
      if (effType === 'choice' && choices.length < 4) choices = [...choices, ...Array.from({ length: 4 - choices.length }, () => ({ fr: '', ar: '', en: '' }))]
      return {
        ...q,
        type: effType,
        answer: Math.min(effAnswer, Math.max(0, choices.length - 1)),
        prompt: { fr: get('pfr', q.prompt.fr ?? ''), ar: get('par', q.prompt.ar ?? ''), en: get('pen', q.prompt.en ?? '') },
        explanation: { fr: get('efr', q.explanation.fr ?? ''), ar: get('ear', q.explanation.ar ?? ''), en: get('een', q.explanation.en ?? '') },
        choices,
        reviewedEN: Boolean(get('pen', q.prompt.en ?? '').trim())
      }
    })
    await replaceData({ ...data, questions: updated })
    setDraft({}); setDraftAnswer(null); setDraftType(null)
    setSaved(language === 'ar' ? 'تم الحفظ' : language === 'en' ? 'Saved' : 'Enregistré')
  }
  const newQuestion = async () => {
    const id = `q-admin-${Date.now()}`
    const blank = { fr: '', ar: '', en: '' }
    const created = {
      id, moduleId: 'physique_03' as const, chapterId: question.chapterId, type: 'choice' as const,
      needsReview: true, prompt: { ...blank }, choices: [{ ...blank }, { ...blank }, { ...blank }, { ...blank }],
      answer: 0, explanation: { ...blank }
    }
    await replaceData({ ...data, questions: [...data.questions, created] })
    setQuestionId(id)
  }
  const duplicateQuestion = async () => {
    const copyId = `${question.id}-copy-${Date.now()}`
    const cloned = { ...structuredClone(question), id: copyId, needsReview: true }
    const idx = data.questions.findIndex((q) => q.id === question.id)
    const next = [...data.questions]
    next.splice(idx + 1, 0, cloned)
    await replaceData({ ...data, questions: next })
    setQuestionId(copyId)
  }
  const deleteQuestion = async () => {
    if (data.questions.length <= 1) return
    if (!window.confirm(language === 'ar' ? 'حذف هذا السؤال؟' : language === 'en' ? 'Delete this question?' : 'Supprimer cette question ?')) return
    const next = data.questions.filter((q) => q.id !== question.id)
    await replaceData({ ...data, questions: next })
    setQuestionId(next[0]?.id ?? '')
  }
  const moveQuestion = async (dir: -1 | 1) => {
    const idx = data.questions.findIndex((q) => q.id === question.id)
    const target = idx + dir
    if (target < 0 || target >= data.questions.length) return
    const next = [...data.questions]
    ;[next[idx], next[target]] = [next[target], next[idx]]
    await replaceData({ ...data, questions: next })
  }
  const field = (key: string, label: string, value: string, missing: boolean) => (
    <label className="admin-field" key={key}>{label} {missing && <span className="missing-badge">⚠ traduction manquante</span>}
      <textarea rows={2} value={value} data-field-key={key} onFocus={(e) => { activeField.current = e.currentTarget }} onInput={(e) => setDraft((d) => ({ ...d, [key]: e.currentTarget.value }))} />
    </label>
  )
  const previewChoices = question.choices.slice(0, effType === 'true_false' ? 2 : undefined).map((_c, i) => ({ fr: choiceText(i, 'fr'), ar: choiceText(i, 'ar'), en: choiceText(i, 'en') }))
  return <section className="panel" style={{ marginTop: 16 }}>
    <span className="eyebrow">ÉDITEUR LIVE</span>
    <h2>Question editor · split-screen</h2>
    <label className="admin-field">Question
      <select value={question.id} onChange={(e) => setQuestionId(e.target.value)}>
        {data.questions.map((q) => <option key={q.id} value={q.id}>{q.id} · {q.chapterId} · {q.type ?? 'choice'}</option>)}
      </select>
    </label>
    <div className="admin-actions" style={{ marginBottom: 10 }}>
      <button type="button" className="button button-primary" onClick={() => void newQuestion()}>{language === 'ar' ? 'سؤال جديد' : language === 'en' ? 'New question' : 'Nouvelle question'}</button>
      <button type="button" className="button button-quiet" onClick={() => void duplicateQuestion()}>{language === 'ar' ? 'تكرار' : language === 'en' ? 'Duplicate' : 'Dupliquer'}</button>
      <button type="button" className="button button-quiet" onClick={() => void moveQuestion(-1)} aria-label="Move up">↑</button>
      <button type="button" className="button button-quiet" onClick={() => void moveQuestion(1)} aria-label="Move down">↓</button>
      <button type="button" className="button button-destructive" onClick={() => void deleteQuestion()}>{language === 'ar' ? 'حذف' : language === 'en' ? 'Delete' : 'Supprimer'}</button>
    </div>
    <div className="admin-actions" style={{ marginBottom: 10 }}>
      <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>{language === 'ar' ? 'النوع' : language === 'en' ? 'Type' : 'Type'}
        <select value={effType} onChange={(e) => setDraftType(e.target.value)}>{['choice', 'true_false', 'equation_builder', 'multi_step'].map((kind) => <option key={kind} value={kind}>{kind}</option>)}</select>
      </label>
      {(effType === 'choice' || effType === 'true_false') && <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>{language === 'ar' ? 'الإجابة الصحيحة' : language === 'en' ? 'Correct answer' : 'Bonne réponse'}
        <select value={effAnswer} onChange={(e) => setDraftAnswer(Number(e.target.value))}>{previewChoices.map((_c, i) => <option key={i} value={i}>{String.fromCharCode(65 + i)}</option>)}</select>
      </label>}
    </div>
    <div className="symbol-toolbar" aria-label="Physics symbols">{SYMBOLS.map((s) => <button type="button" key={s} onClick={() => insertSymbol(s)}>{s}</button>)}</div>
    <div className="admin-editor-grid">
      <div>
        {field('pfr', 'Prompt FR', prompt.fr, !prompt.fr.trim())}
        {field('par', 'Prompt AR', prompt.ar, !prompt.ar.trim())}
        {field('pen', 'Prompt EN', prompt.en, !prompt.en.trim())}
        {question.choices.slice(0, effType === 'true_false' ? 2 : undefined).map((_, i) => <div key={i}>
          {field(`c${i}fr`, `Choix ${String.fromCharCode(65 + i)} FR`, choiceText(i, 'fr'), !choiceText(i, 'fr').trim())}
          {field(`c${i}ar`, `Choix ${String.fromCharCode(65 + i)} AR`, choiceText(i, 'ar'), !choiceText(i, 'ar').trim())}
          {field(`c${i}en`, `Choix ${String.fromCharCode(65 + i)} EN`, choiceText(i, 'en'), !choiceText(i, 'en').trim())}
        </div>)}
        {field('efr', 'Explication FR', expl.fr, false)}
        {field('ear', 'Explication AR', expl.ar, false)}
        {field('een', 'Explanation EN', expl.en, false)}
        <button type="button" className="button button-primary" onClick={() => void save()}>{language === 'ar' ? 'حفظ' : language === 'en' ? 'Save' : 'Enregistrer'}</button>
        {saved && <span role="status"> {saved}</span>}
      </div>
      <div className="phone-frame" aria-label="Mobile preview">
        <span className="eyebrow">{language === 'ar' ? 'معاينة مباشرة' : language === 'en' ? 'Live preview' : 'Aperçu en direct'}</span>
        {question.diagramId && <Diagram id={question.diagramId as DiagramId} language={language} zoomable={false} />}
        <h3><MathText text={localizedText(prompt, language)} /></h3>
        <div className="choice-list">{previewChoices.map((c, i) => <div key={i} className={`choice ${i === effAnswer ? 'correct' : ''}`}><span className="choice-letter">{String.fromCharCode(65 + i)}</span><span className="choice-content"><MathText text={localizedText(c, language)} displayStyle /></span></div>)}</div>
        <p><b>{language === 'ar' ? 'التفسير' : language === 'en' ? 'Explanation' : 'Explication'} :</b> <MathText text={localizedText(expl, language)} /></p>
      </div>
    </div>
  </section>
}


function AdminLessonEditor({ language }: { language: Language }) {
  const data = useAppStore((s) => s.learningData)!
  const replaceData = useAppStore((s) => s.replaceData)
  const [chapterId, setChapterId] = useState(data.chapters[0]?.id ?? '')
  const [lessonId, setLessonId] = useState(data.chapters[0]?.lessons[0]?.id ?? '')
  const [draft, setDraft] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState('')
  const chapter = data.chapters.find((c) => c.id === chapterId) ?? data.chapters[0]
  const lesson = chapter?.lessons.find((l) => l.id === lessonId) ?? chapter?.lessons[0]
  useEffect(() => { setDraft({}); setSaved('') }, [chapterId, lessonId])
  if (!chapter || !lesson) return null
  const get = (key: string, fallback: string) => (key in draft ? draft[key] : fallback)
  const save = async () => {
    const chapters = data.chapters.map((c) => c.id !== chapter.id ? c : {
      ...c,
      lessons: c.lessons.map((l) => l.id !== lesson.id ? l : {
        ...l,
        title: { fr: get('tfr', l.title.fr ?? ''), ar: get('tar', l.title.ar ?? ''), en: get('ten', l.title.en ?? '') },
        summary: { fr: get('sfr', l.summary.fr ?? ''), ar: get('sar', l.summary.ar ?? ''), en: get('sen', l.summary.en ?? '') }
      })
    })
    await replaceData({ ...data, chapters })
    setSaved(language === 'ar' ? 'تم الحفظ' : language === 'en' ? 'Saved' : 'Enregistré')
  }
  const field = (key: string, label: string, value: string) => (
    <label className="admin-field" key={key}>{label}
      <textarea rows={2} value={value} onInput={(e) => setDraft((d) => ({ ...d, [key]: e.currentTarget.value }))} />
    </label>
  )
  return <section className="panel" style={{ marginTop: 16 }}>
    <span className="eyebrow">{language === 'ar' ? 'محرر الدروس' : language === 'en' ? 'Lesson editor' : 'Éditeur de leçons'}</span>
    <h2>{language === 'ar' ? 'عنوان وملخص الدرس' : language === 'en' ? 'Lesson title & summary' : 'Titre et résumé de la leçon'}</h2>
    <label className="admin-field">{language === 'ar' ? 'الفصل' : language === 'en' ? 'Chapter' : 'Chapitre'}
      <select value={chapter.id} onChange={(e) => { setChapterId(e.target.value); const next = data.chapters.find((c) => c.id === e.target.value); setLessonId(next?.lessons[0]?.id ?? '') }}>
        {data.chapters.map((c) => <option key={c.id} value={c.id}>{localizedText(c.title, language)}</option>)}
      </select>
    </label>
    <label className="admin-field">{language === 'ar' ? 'الدرس' : language === 'en' ? 'Lesson' : 'Leçon'}
      <select value={lesson.id} onChange={(e) => setLessonId(e.target.value)}>
        {chapter.lessons.map((l) => <option key={l.id} value={l.id}>{localizedText(l.title, language)}</option>)}
      </select>
    </label>
    {field('tfr', 'Titre FR', get('tfr', lesson.title.fr ?? ''))}
    {field('tar', 'Titre AR', get('tar', lesson.title.ar ?? ''))}
    {field('ten', 'Title EN', get('ten', lesson.title.en ?? ''))}
    {field('sfr', 'Résumé FR', get('sfr', lesson.summary.fr ?? ''))}
    {field('sar', 'Résumé AR', get('sar', lesson.summary.ar ?? ''))}
    {field('sen', 'Summary EN', get('sen', lesson.summary.en ?? ''))}
    <button type="button" className="button button-primary" onClick={() => void save()}>{language === 'ar' ? 'حفظ الدرس' : language === 'en' ? 'Save lesson' : 'Enregistrer la leçon'}</button>
    {saved && <span role="status"> {saved}</span>}
  </section>
}

export default App
