import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { BackgroundMode, ColorTheme } from '../utils/backgroundMode'
import type { Language } from '../domain/types'
import { LoadingProgressAggregator } from '../utils/loadingProgress'

const AtomBackground = lazy(() => import('./AtomBackground'))

interface LoadingSplashProps {
  language: Language
  theme: ColorTheme
  mode: BackgroundMode
  authLoading: boolean
  contentLoaded: boolean
  onReady: () => void
}

export function LoadingSplash({ language, theme, mode, authLoading, contentLoaded, onReady }: LoadingSplashProps) {
  const [slow, setSlow] = useState(false)
  const [readyMinimum, setReadyMinimum] = useState(false)
  const [progress, setProgress] = useState(0)
  const [fontReady, setFontReady] = useState(false)
  const [scenesReady, setScenesReady] = useState(false)
  const [liveStatus, setLiveStatus] = useState('')
  const aggregatorRef = useRef(new LoadingProgressAggregator({
    fonts: 20,
    i18n: 10,
    auth: 25,
    content: 25,
    scenes: 20
  }))
  useEffect(() => {
    const minimum = window.setTimeout(() => setReadyMinimum(true), 900)
    const slowTimer = window.setTimeout(() => setSlow(true), 8000)
    return () => { window.clearTimeout(minimum); window.clearTimeout(slowTimer) }
  }, [])
  useEffect(() => {
    let active = true
    void Promise.resolve(document.fonts?.ready).then(() => {
      if (!active) return
      setFontReady(true)
      setLiveStatus(language === 'ar' ? 'تم تحميل الخطوط' : language === 'en' ? 'Fonts ready' : 'Polices chargées')
    })
    void Promise.all([import('./AtomBackground'), import('./LiveBackground')]).then(() => {
      if (active) setScenesReady(true)
    }).catch(() => {
      if (active) setScenesReady(true)
    })
    return () => { active = false }
  }, [language])
  useEffect(() => {
    const aggregator = aggregatorRef.current
    if (fontReady) aggregator.complete('fonts')
    aggregator.complete('i18n')
    if (!authLoading) aggregator.complete('auth')
    if (contentLoaded) aggregator.complete('content')
    if (scenesReady) aggregator.complete('scenes')
    const target = aggregator.value()
    setProgress(aggregator.smoothedValue(target))
  }, [fontReady, authLoading, contentLoaded, scenesReady])
  useEffect(() => {
    if (readyMinimum && !authLoading && contentLoaded && scenesReady && fontReady) onReady()
  }, [readyMinimum, authLoading, contentLoaded, scenesReady, fontReady, onReady])
  const status = language === 'ar' ? 'جارٍ التحميل…' : language === 'en' ? 'Loading…' : 'Chargement…'
  return <main className="loading-splash" aria-busy={!aggregatorRef.current.isComplete()} aria-live="polite">
    <Suspense fallback={<div className="atom-static-fallback" />}><AtomBackground mode={mode} theme={theme} chapterId={null} routeKey="loading" /></Suspense>
    <div className="loading-wordmark"><span className="loading-mark">ENSH</span><strong>Physique</strong></div>
    <div className="loading-counter" aria-hidden="true">{progress}</div>
    <div className="loading-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div>
    <p>{status}</p>
    <span className="sr-only" aria-live="polite">{liveStatus}</span>
    {slow && <div className="loading-slow"><p>{language === 'ar' ? 'التحميل أطول من المعتاد.' : language === 'en' ? 'Loading is taking longer than usual.' : 'Le chargement prend plus de temps que prévu.'}</p><button type="button" onClick={() => window.location.reload()}>{language === 'ar' ? 'إعادة المحاولة' : language === 'en' ? 'Retry' : 'Réessayer'}</button></div>}
  </main>
}
