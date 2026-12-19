import { useEffect, useRef } from 'react'
import type { BackgroundMode, ColorTheme } from '../utils/backgroundMode'
import type { BackgroundSceneId } from '../modules/modules'
import type { Language } from '../domain/types'
import { DEFAULT_VIBRATION, formatVibrationParameters, vibrationParameters } from '../utils/vibrationPhysics'

interface LiveBackgroundProps {
  scene: BackgroundSceneId
  mode: BackgroundMode
  theme: ColorTheme
  chapterId?: string | null
  language?: Language
}

const TIME_LABEL: Record<Language, string> = { fr: 'Temps', ar: 'الزمن', en: 'Time' }
const SLOWMO_LABEL: Record<Language, string> = {
  fr: 'Ralenti ÷40',
  ar: 'حركة بطيئة ÷40',
  en: 'Slow motion ÷40'
}

export default function LiveBackground({ scene, mode, theme, chapterId, language = 'fr' }: LiveBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const langRef = useRef(language)
  langRef.current = language

  useEffect(() => {
    if (mode === 'off' || scene === 'atom') return
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let lastTime = performance.now()
    let accumulator = 0
    const fixedStep = 1000 / 30
    let tier: 'high' | 'medium' | 'low' = 'high'
    let frameEma = 16.7
    let lowSamples = 0
    // Pointer modulation (damped): x -> frequency ±15%, y -> amplitude.
    let targetFreq = 1
    let targetAmp = 1
    let curFreq = 1
    let curAmp = 1
    let lastPointerAt = 0
    let ringStart = -1e9
    let ringX = 0
    let ringY = 0
    let simTime = 0

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onPointerMove = (event: PointerEvent) => {
      if (reduced || mode === 'calm') return
      const rect = canvas.getBoundingClientRect()
      if (rect.width < 1 || rect.height < 1) return
      targetFreq = 0.85 + 0.3 * Math.min(1, Math.max(0, event.clientX / rect.width))
      targetAmp = 0.6 + 0.8 * Math.min(1, Math.max(0, 1 - event.clientY / rect.height))
      lastPointerAt = performance.now()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (reduced || mode === 'calm') return
      const target = event.target
      if (target instanceof Element && target.closest('a, button, input, select, textarea, [role="button"]')) return
      ringStart = performance.now()
      ringX = event.clientX
      ringY = event.clientY
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })

    const drawVibrationLab = (_time: number, width: number, height: number) => {
      const calm = mode === 'calm'
      const dark = theme === 'dark'
      const lang = langRef.current
      const now = performance.now()
      // Ease back to reference values when idle.
      if (now - lastPointerAt > 2500) { targetFreq = 1; targetAmp = 1 }
      const k = 0.04
      curFreq += (targetFreq - curFreq) * k
      curAmp += (targetAmp - curAmp) * k
      const freq = DEFAULT_VIBRATION.frequencyHz * curFreq
      const params = vibrationParameters(freq)
      const fmt = formatVibrationParameters(params)
      const omega = params.angularVelocity
      const boss = /boss|challenge/i.test(chapterId ?? '')
      const traceColor = boss ? '#A78BFA' : '#F43F5E'
      const ink = dark ? 'rgba(191,233,255,0.55)' : 'rgba(7,89,133,0.55)'
      const gold = dark ? 'rgba(245,158,11,0.75)' : 'rgba(154,91,0,0.7)'
      const axisY = height * 0.3
      const plotX0 = width * 0.06
      const plotX1 = width * 0.94
      const plotW = Math.max(1, plotX1 - plotX0)
      const cycles = 3
      const ampPx = Math.min(height * 0.11, 84) * curAmp * (calm ? 0.55 : 1)
      const slowScale = 1 / 40
      const phase = simTime * omega * slowScale
      const sweepFrac = (simTime * 0.14) % 1
      const sweepX = plotX0 + sweepFrac * plotW

      context.save()
      context.lineWidth = 1
      // Graticule
      context.strokeStyle = dark ? 'rgba(56,189,248,0.10)' : 'rgba(3,107,155,0.10)'
      for (let i = 0; i <= 12; i += 1) {
        const x = plotX0 + (plotW * i) / 12
        context.beginPath(); context.moveTo(x, axisY - ampPx * 1.5); context.lineTo(x, axisY + ampPx * 1.5); context.stroke()
      }
      for (let i = -2; i <= 2; i += 1) {
        const y = axisY + i * ampPx * 0.75
        context.beginPath(); context.moveTo(plotX0, y); context.lineTo(plotX1, y); context.stroke()
      }
      // Time axis
      context.strokeStyle = dark ? 'rgba(226,238,248,0.5)' : 'rgba(15,42,67,0.55)'
      context.beginPath(); context.moveTo(plotX0 - 8, axisY); context.lineTo(plotX1 + 14, axisY); context.stroke()
      context.beginPath()
      context.moveTo(plotX1 + 14, axisY); context.lineTo(plotX1 + 6, axisY - 4); context.lineTo(plotX1 + 6, axisY + 4); context.closePath()
      context.fillStyle = ink; context.fill()
      context.font = '11px system-ui, sans-serif'
      context.fillStyle = ink
      context.direction = 'ltr'
      context.fillText(TIME_LABEL[lang], plotX1 - 30, axisY + ampPx * 1.5 + 34)

      const envAt = (x: number) => {
        const frac = (x - plotX0) / plotW
        if (chapterId === 'ch2') {
          const cyc = (simTime * 0.12) % 1
          const d = ((frac - cyc) % 1 + 1) % 1
          return 0.3 + 0.7 * Math.exp(-d * 3.2)
        }
        return 1
      }
      const signalAt = (x: number) => {
        const frac = (x - plotX0) / plotW
        const theta = phase + frac * cycles * Math.PI * 2
        let v = Math.sin(theta)
        if (chapterId === 'ch4') v = (Math.sin(theta) + Math.sin(theta * 1.06 + 0.7)) / 2
        if (chapterId === 'ch3') v = Math.sin(theta) * (0.75 + 0.45 * Math.exp(-(((sweepFrac - 0.5) / 0.18) ** 2)))
        const ringAge = (now - ringStart) / 1000
        const ring = ringAge >= 0 && ringAge < 3 ? Math.sin(theta * 2.3) * Math.exp(-ringAge * 1.6) * 0.45 : 0
        return axisY - (v + ring) * ampPx * envAt(x)
      }

      // Faint harmonics (High tier only)
      if (tier === 'high' && !calm && chapterId !== 'ch5') {
        context.strokeStyle = dark ? 'rgba(56,189,248,0.10)' : 'rgba(3,107,155,0.10)'
        context.beginPath()
        for (let x = plotX0; x <= plotX1; x += 6) {
          const frac = (x - plotX0) / plotW
          const y = axisY - Math.sin(phase * 2 + frac * cycles * 4 * Math.PI) * ampPx * 0.3
          if (x === plotX0) context.moveTo(x, y); else context.lineTo(x, y)
        }
        context.stroke()
      }

      // Ghost waveform
      context.strokeStyle = boss ? 'rgba(167,139,250,0.28)' : 'rgba(244,63,94,0.28)'
      context.lineWidth = 1.2
      context.beginPath()
      for (let x = plotX0; x <= plotX1; x += 4) {
        const y = signalAt(x)
        if (x === plotX0) context.moveTo(x, y); else context.lineTo(x, y)
      }
      context.stroke()

      // ch5: propagating wave copies
      if (chapterId === 'ch5') {
        context.strokeStyle = dark ? 'rgba(56,189,248,0.16)' : 'rgba(3,107,155,0.16)'
        for (let r = 1; r <= 2; r += 1) {
          context.beginPath()
          for (let x = plotX0; x <= plotX1; x += 5) {
            const frac = (x - plotX0) / plotW
            const y = axisY + r * ampPx * 0.85 - Math.sin(phase - r * 0.9 + frac * cycles * Math.PI * 2) * ampPx * 0.6
            if (x === plotX0) context.moveTo(x, y); else context.lineTo(x, y)
          }
          context.stroke()
        }
      }

      // Bright sweep trail
      const trailLen = plotW * 0.16
      const grad = context.createLinearGradient(sweepX - trailLen, 0, sweepX, 0)
      grad.addColorStop(0, 'rgba(244,63,94,0)')
      grad.addColorStop(1, boss ? 'rgba(167,139,250,0.95)' : 'rgba(244,63,94,0.95)')
      context.strokeStyle = grad
      context.lineWidth = calm ? 1.4 : 2.2
      if (tier === 'high' && !calm) { context.shadowColor = traceColor; context.shadowBlur = 10 }
      context.beginPath()
      const trailStart = Math.max(plotX0, sweepX - trailLen)
      for (let x = trailStart; x <= sweepX; x += 3) {
        const y = signalAt(x)
        if (x === trailStart) context.moveTo(x, y); else context.lineTo(x, y)
      }
      context.stroke()
      context.shadowBlur = 0
      // Sweep point
      const sy = signalAt(sweepX)
      context.fillStyle = '#FFF1F2'
      context.beginPath(); context.arc(sweepX, sy, calm ? 2 : 3, 0, Math.PI * 2); context.fill()

      // ch2 dashed envelope
      if (chapterId === 'ch2') {
        context.setLineDash([5, 5])
        context.strokeStyle = gold
        for (const sgn of [-1, 1]) {
          context.beginPath()
          for (let x = plotX0; x <= plotX1; x += 6) {
            const y = axisY + sgn * ampPx * envAt(x)
            if (x === plotX0) context.moveTo(x, y); else context.lineTo(x, y)
          }
          context.stroke()
        }
        context.setLineDash([])
      }

      // D amplitude marker (right)
      const dx = plotX1 - 6
      context.strokeStyle = gold
      context.fillStyle = gold
      context.beginPath(); context.moveTo(dx, axisY - ampPx); context.lineTo(dx, axisY + ampPx); context.stroke()
      for (const yy of [axisY - ampPx, axisY + ampPx]) {
        context.beginPath(); context.moveTo(dx - 5, yy); context.lineTo(dx + 5, yy); context.stroke()
      }
      context.font = 'italic 13px system-ui, sans-serif'
      context.fillText('D', dx + 8, axisY + 4)

      // T bracket spanning exactly one cycle
      const periodPx = plotW / cycles
      const bx0 = plotX0 + periodPx * 0.5
      const by = axisY + ampPx * 1.5 + 16
      context.strokeStyle = gold
      context.beginPath()
      context.moveTo(bx0, by); context.lineTo(bx0 + periodPx, by)
      context.moveTo(bx0, by - 5); context.lineTo(bx0, by + 5)
      context.moveTo(bx0 + periodPx, by - 5); context.lineTo(bx0 + periodPx, by + 5)
      context.stroke()
      for (const [ax, dir] of [[bx0, 1], [bx0 + periodPx, -1]] as const) {
        context.beginPath()
        context.moveTo(ax, by); context.lineTo(ax + dir * 7, by - 3.5); context.lineTo(ax + dir * 7, by + 3.5); context.closePath(); context.fill()
      }
      context.font = '11px system-ui, sans-serif'
      context.fillText(`T = ${fmt.periodMs} ms`, bx0 + periodPx / 2 - 34, by + 16)

      // Rotating phasor
      const mobile = width < 640
      const phasorR = Math.min(46, ampPx * 0.95)
      const pcx = plotX0 + phasorR + 10
      const pcy = axisY
      if (!mobile || tier !== 'low') {
        context.strokeStyle = ink
        context.beginPath(); context.arc(pcx, pcy, phasorR, 0, Math.PI * 2); context.stroke()
        const px = pcx + Math.cos(phase) * phasorR
        const py = pcy - Math.sin(phase) * phasorR
        context.strokeStyle = traceColor
        context.beginPath(); context.moveTo(pcx, pcy); context.lineTo(px, py); context.stroke()
        context.fillStyle = traceColor
        context.beginPath(); context.arc(px, py, 3, 0, Math.PI * 2); context.fill()
        context.setLineDash([3, 4])
        context.strokeStyle = ink
        context.beginPath(); context.moveTo(px, py); context.lineTo(sweepX, py); context.stroke()
        context.setLineDash([])
      }

      // Mass-spring-damper (upper-left, desktop tiers)
      if (!mobile && tier !== 'low') {
        const mx = plotX0 + 14
        const my = axisY - ampPx * 1.9
        const disp = Math.sin(phase) * 14
        context.strokeStyle = ink
        context.strokeRect(mx + disp, my, 44, 26)
        context.beginPath()
        const coils = 7
        for (let i = 0; i <= coils; i += 1) {
          const sx = mx + 36 + (i * 9)
          const sy2 = my + 13 + (i % 2 === 0 ? -6 : 6)
          if (i === 0) context.moveTo(sx, my + 13); else context.lineTo(sx, sy2)
        }
        context.lineTo(mx + 104, my + 13)
        context.stroke()
        context.beginPath(); context.moveTo(mx + 104, my - 16); context.lineTo(mx + 104, my + 42); context.stroke()
        context.font = '10px system-ui, sans-serif'
        context.fillStyle = ink
        context.fillText('m', mx + disp + 19, my + 17)
        context.fillText('k', mx + 58, my + 4)
      }

      // Legend block (top-inline-end), LTR-isolated numbers
      const legendX = plotX1 - 210
      const legendY = Math.max(18, axisY - ampPx * 1.5 - 64)
      context.font = '11px ui-monospace, monospace'
      context.fillStyle = dark ? 'rgba(226,238,248,0.8)' : 'rgba(15,42,67,0.8)'
      context.direction = 'ltr'
      context.fillText(`f = ${fmt.rpm} RPM = ${fmt.fHz} Hz`, legendX, legendY)
      context.fillText(`T = ${fmt.periodMs} ms`, legendX, legendY + 15)
      context.fillText(`ω = 2πf = ${fmt.omega} rad/s`, legendX, legendY + 30)
      context.fillText(`D = ${fmt.amplitudeMm} mm`, legendX, legendY + 45)
      context.fillStyle = gold
      context.font = '10px system-ui, sans-serif'
      context.fillText(SLOWMO_LABEL[lang], legendX, legendY + 61)

      // Ring-down shockwave from pointer
      const ringAge = (now - ringStart) / 1000
      if (ringAge >= 0 && ringAge < 1.6 && !calm) {
        context.globalAlpha = (1 - ringAge / 1.6) * 0.5
        context.strokeStyle = traceColor
        context.beginPath(); context.arc(ringX, ringY, 12 + ringAge * 150, 0, Math.PI * 2); context.stroke()
        context.globalAlpha = 1
      }
      context.restore()
    }

    const draw = (time: number) => {
      const rect = canvas.getBoundingClientRect()
      const width = rect.width
      const height = rect.height
      const calm = mode === 'calm'
      context.clearRect(0, 0, width, height)
      context.fillStyle = theme === 'dark' ? '#030813' : '#F2F7FC'
      context.fillRect(0, 0, width, height)
      if (scene === 'vibrationLab') {
        drawVibrationLab(time, width, height)
      } else if (scene === 'electromagnetismOptics') {
        const alpha = calm ? 0.12 : 0.2
        const speed = calm ? 0.00012 : 0.00028
        context.save()
        context.lineWidth = 1
        for (let line = 0; line < 7; line += 1) {
          context.beginPath()
          for (let x = -20; x <= width + 20; x += 16) {
            const phase = time * speed + line * 0.9
            const y = height * (0.12 + line * 0.1) + Math.sin(x * 0.018 + phase) * 28
            if (x === -20) context.moveTo(x, y); else context.lineTo(x, y)
          }
          context.strokeStyle = line % 3 === 0 ? `rgba(139,92,246,${alpha})` : line % 3 === 1 ? `rgba(34,211,238,${alpha})` : `rgba(245,158,11,${alpha * 0.7})`
          context.stroke()
        }
        context.restore()
      } else {
        const alpha = calm ? 0.12 : 0.2
        const cyan = theme === 'dark' ? `rgba(56,189,248,${alpha * 0.55})` : `rgba(7,89,133,${alpha * 0.45})`
        for (let i = 0; i < 14; i += 1) {
          const x = ((i * 137.5 + time * 0.006) % (width + 80)) - 40
          const y = height * (0.12 + ((i * 47) % 76) / 100)
          context.beginPath()
          context.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2)
          context.fillStyle = cyan
          context.fill()
        }
      }
      const gradient = context.createLinearGradient(0, height * 0.65, 0, height)
      gradient.addColorStop(0, 'rgba(3,8,19,0)')
      gradient.addColorStop(1, theme === 'dark' ? 'rgba(3,8,19,.82)' : 'rgba(242,247,252,.72)')
      context.fillStyle = gradient
      context.fillRect(0, height * 0.65, width, height * 0.35)
    }

    const animate = (time: number) => {
      const dtMs = Math.min(100, time - lastTime)
      lastTime = time
      frameEma = frameEma * 0.92 + dtMs * 0.08
      if (frameEma > 26 && tier !== 'low') {
        lowSamples += 1
        if (lowSamples >= 3) { tier = tier === 'high' ? 'medium' : 'low'; lowSamples = 0 }
      } else if (frameEma < 17) lowSamples = 0
      accumulator += dtMs
      if (!reduced && accumulator >= fixedStep) {
        simTime += accumulator / 1000
        draw(time)
        accumulator = 0
      } else if (reduced && !frame) {
        draw(0)
      }
      if (!reduced) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [scene, mode, theme, chapterId])

  if (scene === 'atom') return null
  return <canvas ref={canvasRef} className="live-background-canvas" aria-hidden="true" />
}
