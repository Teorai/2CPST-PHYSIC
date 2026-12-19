import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ATOM_QUALITY,
  AtomSimulation,
  adjustAtomQuality,
  getInitialAtomQuality
} from './atomSimulation'
import type { AtomQuality, AtomQualityProfile } from './atomSimulation'
import type { BackgroundMode, ColorTheme } from '../utils/backgroundMode'

interface AtomBackgroundProps {
  mode: BackgroundMode
  theme: ColorTheme
  chapterId: string | null
  routeKey: string
}

interface AtomPalette {
  orbit: string
  glow: string
  warm: string
  violet: string
}

interface BokehDisc {
  x: number
  y: number
  radius: number
  depth: number
  phase: number
  warm: boolean
}

const BOKEH: BokehDisc[] = [
  { x: 0.58, y: 0.18, radius: 24, depth: 0.7, phase: 0.2, warm: false },
  { x: 0.72, y: 0.08, radius: 15, depth: 1.15, phase: 1.8, warm: false },
  { x: 0.93, y: 0.36, radius: 32, depth: 0.55, phase: 2.3, warm: true },
  { x: 0.64, y: 0.53, radius: 19, depth: 1.3, phase: 4.1, warm: false },
  { x: 0.84, y: 0.68, radius: 13, depth: 0.85, phase: 5.2, warm: false },
  { x: 0.98, y: 0.12, radius: 21, depth: 1.4, phase: 3.2, warm: false },
  { x: 0.49, y: 0.34, radius: 11, depth: 0.6, phase: 0.9, warm: false },
  { x: 0.78, y: 0.39, radius: 27, depth: 0.95, phase: 2.9, warm: false },
  { x: 0.91, y: 0.83, radius: 17, depth: 1.2, phase: 5.7, warm: true },
  { x: 0.69, y: 0.88, radius: 22, depth: 0.65, phase: 4.7, warm: false },
  { x: 0.55, y: 0.72, radius: 12, depth: 1.45, phase: 3.8, warm: false },
  { x: 0.87, y: 0.23, radius: 16, depth: 0.8, phase: 1.1, warm: false }
]

const STROKE_CHUNK = 8
const TRAIL_POINTS = 8
const ORBIT_COUNT = 3
const FIXED_STEP = 1 / 60
const TAU = Math.PI * 2

function readToken(token: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim()
  if (!/^#[0-9a-f]{6}$/i.test(value)) {
    throw new Error(`Expected ${token} to be a six-digit hex color, received "${value}"`)
  }
  return value
}

function readPalette(): AtomPalette {
  return {
    orbit: readToken('--color-atom-orbit'),
    glow: readToken('--color-atom-glow'),
    warm: readToken('--color-atom-warm'),
    violet: readToken('--color-atom-violet')
  }
}

function rgba(hex: string, alpha: number): string {
  const value = Number.parseInt(hex.slice(1), 16)
  const red = (value >> 16) & 255
  const green = (value >> 8) & 255
  const blue = value & 255
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}

function createGlowTexture(palette: AtomPalette): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const context = canvas.getContext('2d')
  if (!context) return canvas

  const center = 128
  const halo = context.createRadialGradient(center, center, 0, center, center, 126)
  halo.addColorStop(0, rgba('#FFFFFF', 0.34))
  halo.addColorStop(0.08, rgba(palette.glow, 0.24))
  halo.addColorStop(0.38, rgba(palette.glow, 0.1))
  halo.addColorStop(1, rgba(palette.glow, 0))
  context.fillStyle = halo
  context.fillRect(0, 0, canvas.width, canvas.height)

  const core = context.createRadialGradient(center, center, 0, center, center, 24)
  core.addColorStop(0, 'rgba(255,255,255,1)')
  core.addColorStop(0.2, 'rgba(236,251,255,.98)')
  core.addColorStop(0.56, rgba(palette.glow, 0.8))
  core.addColorStop(1, rgba(palette.glow, 0))
  context.fillStyle = core
  context.fillRect(center - 25, center - 25, 50, 50)

  const flare = context.createLinearGradient(18, center, 238, center)
  flare.addColorStop(0, rgba(palette.glow, 0))
  flare.addColorStop(0.42, rgba(palette.glow, 0.08))
  flare.addColorStop(0.5, 'rgba(255,255,255,.58)')
  flare.addColorStop(0.58, rgba(palette.glow, 0.08))
  flare.addColorStop(1, rgba(palette.glow, 0))
  context.fillStyle = flare
  context.fillRect(18, center - 0.7, 220, 1.4)
  return canvas
}

function createBokehTexture(color: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 96
  canvas.height = 96
  const context = canvas.getContext('2d')
  if (!context) return canvas

  const gradient = context.createRadialGradient(48, 48, 0, 48, 48, 48)
  gradient.addColorStop(0, rgba(color, 0.15))
  gradient.addColorStop(0.28, rgba(color, 0.07))
  gradient.addColorStop(0.7, rgba(color, 0.022))
  gradient.addColorStop(1, rgba(color, 0))
  context.fillStyle = gradient
  context.fillRect(0, 0, 96, 96)
  return canvas
}

function createNoisePattern(context: CanvasRenderingContext2D): CanvasPattern | null {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const noiseContext = canvas.getContext('2d')
  if (!noiseContext) return null

  const image = noiseContext.createImageData(canvas.width, canvas.height)
  let seed = 0x1234abcd
  for (let index = 0; index < image.data.length; index += 4) {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    const value = 160 + (seed & 63)
    image.data[index] = value
    image.data[index + 1] = value
    image.data[index + 2] = value
    image.data[index + 3] = 255
  }
  noiseContext.putImageData(image, 0, 0)
  return context.createPattern(canvas, 'repeat')
}

function getSceneCenter(width: number, height: number, scrollY: number, output: Float32Array): void {
  if (width <= 680) {
    output[0] = width * 0.5
    output[1] = Math.min(230, height * 0.24) - scrollY * 0.2
    output[2] = Math.min(width * 0.43, height * 0.23)
    return
  }
  output[0] = width * 0.9
  output[1] = height * 0.2 - scrollY * 0.2
  output[2] = Math.min(width * 0.48, height * 0.43)
}

function interpolateOrbitPoint(
  simulation: AtomSimulation,
  orbit: number,
  phase: number,
  output: Float32Array,
  outputOffset: number
): number {
  const count = simulation.pointCount
  const normalized = ((phase % TAU) + TAU) % TAU / TAU * count
  const index = Math.floor(normalized)
  const next = (index + 1) % count
  const fraction = normalized - index
  const base = orbit * 4 * count + index
  const nextBase = orbit * 4 * count + next
  const positions = simulation.orbitPositions
  const depths = simulation.orbitDepths
  const positionOffset = base * 2
  const nextPositionOffset = nextBase * 2
  output[outputOffset] = positions[positionOffset] + (positions[nextPositionOffset] - positions[positionOffset]) * fraction
  output[outputOffset + 1] = positions[positionOffset + 1] + (positions[nextPositionOffset + 1] - positions[positionOffset + 1]) * fraction
  return depths[base] + (depths[nextBase] - depths[base]) * fraction
}

export default function AtomBackground({ mode, theme, chapterId, routeKey }: AtomBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const simulationRef = useRef<AtomSimulation | null>(null)
  const modeRef = useRef(mode)
  const themeRef = useRef(theme)
  const paletteThemeRef = useRef(theme)
  const chapterIdRef = useRef(chapterId)
  const routeRef = useRef(routeKey)
  const paletteRefreshFrameRef = useRef<number | null>(null)
  const updateAnimationRef = useRef<() => void>(() => {})
  const refreshPaletteRef = useRef<() => void>(() => {})
  const crossfadeRef = useRef<() => void>(() => {})
  const [useFallback, setUseFallback] = useState(false)

  useLayoutEffect(() => {
    const themeChanged = paletteThemeRef.current !== theme
    modeRef.current = mode
    themeRef.current = theme
    paletteThemeRef.current = theme
    chapterIdRef.current = chapterId
    simulationRef.current?.setChapter(chapterId)
    if (themeChanged) {
      if (paletteRefreshFrameRef.current !== null) cancelAnimationFrame(paletteRefreshFrameRef.current)
      paletteRefreshFrameRef.current = requestAnimationFrame(() => {
        refreshPaletteRef.current()
        paletteRefreshFrameRef.current = null
      })
    }
    if (routeRef.current !== routeKey) {
      routeRef.current = routeKey
      crossfadeRef.current()
    }
    updateAnimationRef.current()
  }, [chapterId, mode, routeKey, theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const cores = navigator.hardwareConcurrency || 4
    if (cores <= 2) {
      setUseFallback(true)
      return
    }

    const context = canvas.getContext('2d', { alpha: true, desynchronized: true })
    if (!context) {
      setUseFallback(true)
      return
    }

    let width = 0
    let height = 0
    let pixelRatio = 1
    let quality: AtomQuality = getInitialAtomQuality(window.innerWidth, window.innerHeight, cores)
    let qualityProfile: AtomQualityProfile = ATOM_QUALITY[quality]
    let sceneTime = 0
    let previousFrame = 0
    let accumulator = 0
    let frameAverage = 16.7
    let frameCount = 0
    let slowSamples = 0
    let fastSamples = 0
    let scrollY = window.scrollY
    let visible = document.visibilityState === 'visible'
    let inView = true
    let animationFrame: number | null = null
    let fadeFrame: number | null = null
    let palette = readPalette()
    let nucleusTexture = createGlowTexture(palette)
    let coolBokehTexture = createBokehTexture(palette.glow)
    let warmBokehTexture = createBokehTexture(palette.warm)
    const noisePattern = createNoisePattern(context)
    const bloomCanvas = document.createElement('canvas')
    let bloomContext = bloomCanvas.getContext('2d')
    const electronPoints = new Float32Array(ORBIT_COUNT * TRAIL_POINTS * 2)
    const electronDepths = new Float32Array(ORBIT_COUNT * TRAIL_POINTS)
    const electronDot = new Float32Array(ORBIT_COUNT * 2)
    const sceneCenter = new Float32Array(3)
    const simulation = new AtomSimulation(qualityProfile.samples)
    simulationRef.current = simulation
    simulation.setChapter(chapterIdRef.current)

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

    const observers = new Set<Element>()
    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting
        updateAnimation()
      }, { rootMargin: '100px' })
    const chapterObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver((entries) => {
        let mostVisible: IntersectionObserverEntry | undefined
        for (const entry of entries) {
          if (entry.isIntersecting && (!mostVisible || entry.intersectionRatio > mostVisible.intersectionRatio)) {
            mostVisible = entry
          }
        }
        const observedChapter = mostVisible?.target.getAttribute('data-chapter-id')
        if (observedChapter) simulation.setChapter(observedChapter)
      }, { threshold: [0.2, 0.45, 0.7] })

    const applyQuality = (nextQuality: AtomQuality) => {
      if (quality === nextQuality) return
      quality = nextQuality
      qualityProfile = ATOM_QUALITY[quality]
      simulation.setResolution(qualityProfile.samples)
      canvas.dataset.quality = quality
      resize()
    }

    const resize = () => {
      width = document.documentElement.clientWidth
      height = document.documentElement.clientHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(width * pixelRatio))
      canvas.height = Math.max(1, Math.round(height * pixelRatio))
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.imageSmoothingEnabled = true
      simulation.setResolution(qualityProfile.samples)

      const bloomScale = qualityProfile.bloom ? qualityProfile.bloomScale : 0
      bloomCanvas.width = Math.max(1, Math.round(width * pixelRatio * bloomScale))
      bloomCanvas.height = Math.max(1, Math.round(height * pixelRatio * bloomScale))
      bloomContext = qualityProfile.bloom ? bloomCanvas.getContext('2d') : null
      canvas.dataset.quality = quality
      canvas.dataset.theme = themeRef.current
    }

    const refreshPalette = () => {
      palette = readPalette()
      nucleusTexture = createGlowTexture(palette)
      coolBokehTexture = createBokehTexture(palette.glow)
      warmBokehTexture = createBokehTexture(palette.warm)
      drawFrame(sceneTime)
    }
    refreshPaletteRef.current = refreshPalette

    const refreshChapterTargets = () => {
      if (!chapterObserver) return
      chapterObserver.disconnect()
      observers.clear()
      document.querySelectorAll<HTMLElement>('.road-item[data-chapter-id]').forEach((item) => {
        if (observers.has(item)) return
        observers.add(item)
        chapterObserver.observe(item)
      })
    }

    const drawBokeh = (time: number, calm: boolean) => {
      const count = qualityProfile.bokeh
      for (let index = 0; index < count; index += 1) {
        const disc = BOKEH[index]
        const driftX = Math.sin(time * 0.045 + disc.phase) * 5
        const driftY = Math.cos(time * 0.052 + disc.phase) * 7
        const parallaxX = simulation.pointerTiltY * 26 * disc.depth
        const parallaxY = simulation.pointerTiltX * 22 * disc.depth
        const x = width * disc.x + driftX + parallaxX
        const y = height * disc.y + driftY + parallaxY
        const radius = disc.radius * (0.82 + 0.18 * Math.sin(time * 0.16 + disc.phase))
        const texture = disc.warm ? warmBokehTexture : coolBokehTexture
        context.globalAlpha = (calm ? 0.38 : 0.72) * (quality === 'low' ? 0.55 : 1)
        context.drawImage(texture, x - radius, y - radius, radius * 2, radius * 2)
      }
      context.globalAlpha = 1
    }

    const drawOrbits = (time: number, calm: boolean) => {
      const samples = simulation.pointCount
      const chunkCount = Math.ceil(samples / STROKE_CHUNK)
      const positions = simulation.orbitPositions
      const depths = simulation.orbitDepths
      const chapterMix = simulation.chapterMix
      const chapterTwo = chapterMix[2]
      const chapterFour = chapterMix[4]
      const decay = 0.58 + 0.42 * (0.5 + 0.5 * Math.sin(time * 0.22))
      const chapterTwoGain = 1 - chapterTwo + chapterTwo * decay

      for (let orbit = 0; orbit < 3; orbit += 1) {
        const orbitBrightness = 0.62 + 0.38 * (0.5 + 0.5 * Math.sin(time * 0.43 + orbit * Math.PI))
        const chapterFourGain = 1 - chapterFour + chapterFour * orbitBrightness
        for (let stroke = 0; stroke < qualityProfile.strokes; stroke += 1) {
          const base = (orbit * 4 + stroke) * samples
          for (let chunk = 0; chunk < chunkCount; chunk += 1) {
            const first = chunk * STROKE_CHUNK
            const last = Math.min(samples, first + STROKE_CHUNK)
            const firstIndex = base + first
            const startOffset = firstIndex * 2
            let depthTotal = 0
            let pointCount = 0
            for (let sample = first; sample < last; sample += 1) {
              depthTotal += depths[base + sample]
              pointCount += 1
            }
            const depth = depthTotal / Math.max(1, pointCount)
            const depthBrightness = depth >= 0
              ? 0.31 + Math.min(0.38, depth * 0.34)
              : 0.055 + Math.max(0, depth + 1) * 0.12
            const strokeGain = stroke === 0 || stroke === qualityProfile.strokes - 1 ? 0.72 : 0.5
            context.globalAlpha = depthBrightness * strokeGain * chapterTwoGain * chapterFourGain * (calm ? 0.58 : 1)
            const portion = first / samples
            const warmSection = (portion > 0.19 && portion < 0.29 && orbit === 1)
              || (portion > 0.66 && portion < 0.75 && orbit === 2)
            context.strokeStyle = simulation.hasBossTint && warmSection
              ? palette.violet
              : warmSection ? palette.warm : palette.orbit
            context.lineWidth = quality === 'low' ? 0.8 : stroke === 0 ? 0.82 : 0.56
            context.beginPath()
            context.moveTo(positions[startOffset], positions[startOffset + 1])
            for (let sample = first + 1; sample <= last; sample += 1) {
              const point = sample % samples
              const offset = (base + point) * 2
              context.lineTo(positions[offset], positions[offset + 1])
            }
            context.stroke()
          }
        }
      }
      context.globalAlpha = 1
      context.globalCompositeOperation = themeRef.current === 'dark' ? 'lighter' : 'source-over'
    }

    const fillElectronPoints = (speedScale: number) => {
      const phases = simulation.orbitPhases
      const chapterMix = simulation.chapterMix
      const decay = 0.58 + 0.42 * (0.5 + 0.5 * Math.sin(sceneTime * 0.22))
      const trailGain = 1 - chapterMix[2] + chapterMix[2] * decay
      for (let orbit = 0; orbit < 3; orbit += 1) {
        for (let step = 0; step < TRAIL_POINTS; step += 1) {
          const trailPhase = phases[orbit] - step * 0.055 * speedScale
          const offset = (orbit * TRAIL_POINTS + step) * 2
          electronDepths[orbit * TRAIL_POINTS + step] = interpolateOrbitPoint(
            simulation, orbit, trailPhase, electronPoints, offset
          )
        }
        electronDot[orbit * 2] = electronPoints[orbit * TRAIL_POINTS * 2]
        electronDot[orbit * 2 + 1] = electronPoints[orbit * TRAIL_POINTS * 2 + 1]
      }
      return trailGain
    }

    const drawElectrons = (trailGain: number, calm: boolean) => {
      for (let orbit = 0; orbit < 3; orbit += 1) {
        const base = orbit * TRAIL_POINTS
        context.strokeStyle = palette.glow
        context.lineWidth = calm ? 0.8 : 1.05
        for (let point = 0; point < TRAIL_POINTS - 1; point += 1) {
          const first = (base + point) * 2
          const second = (base + point + 1) * 2
          const depthGain = electronDepths[base + point] > 0 ? 1 : 0.5
          context.globalAlpha = (1 - point / TRAIL_POINTS) ** 2 * trailGain * depthGain * (calm ? 0.42 : 0.8)
          context.beginPath()
          context.moveTo(electronPoints[first], electronPoints[first + 1])
          context.lineTo(electronPoints[second], electronPoints[second + 1])
          context.stroke()
        }
        const x = electronDot[orbit * 2]
        const y = electronDot[orbit * 2 + 1]
        context.globalAlpha = calm ? 0.72 : 0.96
        context.fillStyle = '#F7FCFF'
        context.shadowColor = palette.glow
        context.shadowBlur = calm ? 8 : 15
        context.beginPath()
        context.arc(x, y, calm ? 2 : 2.7, 0, TAU)
        context.fill()
        context.shadowBlur = 0
      }
      context.globalAlpha = 1
    }

    const drawWaveRings = (time: number, centerX: number, centerY: number, radius: number) => {
      const waveWeight = simulation.chapterMix[5]
      if (waveWeight < 0.01) return
      for (let ring = 0; ring < 3; ring += 1) {
        const phase = (time * 0.08 + ring / 3) % 1
        context.globalAlpha = waveWeight * (1 - phase) * 0.12
        context.strokeStyle = palette.glow
        context.lineWidth = 0.7
        context.beginPath()
        context.arc(centerX, centerY, radius * (0.12 + phase * 0.48), 0, TAU)
        context.stroke()
      }
      context.globalAlpha = 1
    }

    const drawShockwave = (centerX: number, centerY: number, calm: boolean) => {
      const age = simulation.shockwaveTime
      if (age < 0 || calm) return
      const expansion = age / 2.4
      context.globalAlpha = (1 - expansion) * 0.27
      context.strokeStyle = palette.glow
      context.lineWidth = 1.15
      context.beginPath()
      context.arc(centerX, centerY, expansion * 240, 0, TAU)
      context.stroke()
      context.globalAlpha = 1
    }

    const drawBloom = (centerX: number, centerY: number, glowRadius: number, nucleusScale: number, calm: boolean) => {
      if (!qualityProfile.bloom || !bloomContext) return
      bloomContext.setTransform(
        bloomCanvas.width / Math.max(1, width),
        0,
        0,
        bloomCanvas.height / Math.max(1, height),
        0,
        0
      )
      bloomContext.clearRect(0, 0, width, height)
      bloomContext.globalCompositeOperation = 'lighter'
      if ('filter' in bloomContext) bloomContext.filter = 'blur(13px)'
      bloomContext.globalAlpha = calm ? 0.32 : 0.58
      bloomContext.fillStyle = '#FFFFFF'
      bloomContext.beginPath()
      bloomContext.arc(centerX, centerY, 8 * nucleusScale, 0, TAU)
      bloomContext.fill()
      for (let orbit = 0; orbit < 3; orbit += 1) {
        bloomContext.globalAlpha = calm ? 0.3 : 0.66
        bloomContext.beginPath()
        bloomContext.arc(electronDot[orbit * 2], electronDot[orbit * 2 + 1], 5.5, 0, TAU)
        bloomContext.fill()
      }
      bloomContext.globalAlpha = 0.82
      bloomContext.beginPath()
      bloomContext.arc(centerX, centerY, glowRadius * 0.22, 0, TAU)
      bloomContext.fill()
      if ('filter' in bloomContext) bloomContext.filter = 'none'

      context.save()
      context.globalCompositeOperation = themeRef.current === 'dark' ? 'lighter' : 'source-over'
      context.globalAlpha = themeRef.current === 'dark' ? 0.62 : 0.24
      context.drawImage(bloomCanvas, 0, 0, width, height)
      context.restore()
    }

    const drawFrame = (time: number) => {
      if (modeRef.current === 'off') return
      const calm = modeRef.current === 'calm'
      getSceneCenter(width, height, scrollY, sceneCenter)
      const centerX = sceneCenter[0] + simulation.pointerTiltY * 10
      const centerY = sceneCenter[1] + simulation.pointerTiltX * 10
      const radius = sceneCenter[2]
      const chapterMix = simulation.chapterMix
      const resonanceWeight = chapterMix[3]
      const sweep = 0.82 + 0.18 * (0.5 + 0.5 * Math.sin(time * 0.17))
      const resonance = Math.exp(-(((sweep - 0.91) / 0.1) ** 2))
      const pulseFrequency = TAU / 5.2 + resonanceWeight * resonance * 0.38
      const pulse = 1 + Math.sin(time * pulseFrequency) * (calm ? 0.012 : 0.026)
      const nucleusScale = pulse * (1 + simulation.cursorProximity * (calm ? 0.025 : 0.075) + resonanceWeight * resonance * 0.045)
      const glowRadius = Math.max(74, radius * 0.5)
      const blendMode = themeRef.current === 'dark' ? 'lighter' : 'source-over'

      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = blendMode
      drawBokeh(time, calm)
      simulation.projectFrame(centerX, centerY, radius, time, qualityProfile.strokes, calm)
      drawOrbits(time, calm)

      const speedScale = calm ? 0.48 : 1
      const trailGain = fillElectronPoints(speedScale)
      drawBloom(centerX, centerY, glowRadius, nucleusScale, calm)
      drawElectrons(trailGain, calm)
      drawWaveRings(time, centerX, centerY, radius)
      drawShockwave(centerX, centerY, calm)

      context.globalCompositeOperation = blendMode
      context.globalAlpha = themeRef.current === 'dark' ? (calm ? 0.78 : 1) : 0.5
      const textureSize = glowRadius * 2 * nucleusScale
      context.drawImage(nucleusTexture, centerX - textureSize / 2, centerY - textureSize / 2, textureSize, textureSize)
      context.globalAlpha = 1

      if (qualityProfile.grain && noisePattern) {
        context.globalCompositeOperation = 'soft-light'
        context.globalAlpha = themeRef.current === 'dark' ? (calm ? 0.018 : 0.035) : 0.012
        context.fillStyle = noisePattern
        context.fillRect(0, 0, width, height)
      }
      context.globalCompositeOperation = 'source-over'
      context.globalAlpha = 1
    }

    const canAnimate = () => modeRef.current !== 'off'
      && visible
      && inView
      && !motionPreference.matches

    const tick = (timestamp: number) => {
      animationFrame = null
      if (!canAnimate()) {
        previousFrame = 0
        return
      }

      const elapsed = previousFrame === 0 ? FIXED_STEP : Math.min((timestamp - previousFrame) / 1000, 0.05)
      previousFrame = timestamp
      frameAverage = frameAverage * 0.92 + elapsed * 1000 * 0.08
      frameCount += 1
      if (frameCount >= 60) {
        if (frameAverage > 25) {
          slowSamples += 1
          fastSamples = 0
        } else if (frameAverage < 16 && quality !== 'high') {
          fastSamples += 1
          slowSamples = 0
        } else {
          slowSamples = Math.max(0, slowSamples - 1)
          fastSamples = Math.max(0, fastSamples - 1)
        }
        frameCount = 0
        if (slowSamples >= 2 && quality !== 'low') {
          slowSamples = 0
          applyQuality(adjustAtomQuality(quality, frameAverage))
        } else if (fastSamples >= 6) {
          fastSamples = 0
          applyQuality(adjustAtomQuality(quality, frameAverage))
        }
      }

      accumulator += elapsed
      let steps = 0
      while (accumulator >= FIXED_STEP && steps < 3) {
        getSceneCenter(width, height, scrollY, sceneCenter)
        simulation.step(FIXED_STEP, modeRef.current === 'calm', sceneCenter[0], sceneCenter[1], sceneCenter[2])
        sceneTime += FIXED_STEP * (modeRef.current === 'calm' ? 0.62 : 1)
        accumulator -= FIXED_STEP
        steps += 1
      }
      if (modeRef.current !== 'calm' || frameCount % 2 === 0) drawFrame(sceneTime)
      if (canAnimate()) {
        animationFrame = requestAnimationFrame(tick)
      } else {
        updateAnimation()
      }
    }

    const updateAnimation = () => {
      if (!canAnimate()) {
        if (animationFrame !== null) cancelAnimationFrame(animationFrame)
        animationFrame = null
        previousFrame = 0
        return
      }
      if (animationFrame === null) {
        previousFrame = 0
        animationFrame = requestAnimationFrame(tick)
      }
    }
    updateAnimationRef.current = updateAnimation

    const crossfade = () => {
      if (motionPreference.matches) {
        refreshChapterTargets()
        return
      }
      canvas.style.transition = 'opacity 240ms ease-out'
      canvas.style.opacity = '0.72'
      if (fadeFrame !== null) cancelAnimationFrame(fadeFrame)
      fadeFrame = requestAnimationFrame(() => {
        fadeFrame = requestAnimationFrame(() => {
          canvas.style.opacity = '1'
          fadeFrame = null
          refreshChapterTargets()
        })
      })
    }
    crossfadeRef.current = crossfade

    const handlePointerMove = (event: PointerEvent) => {
      if (motionPreference.matches) return
      simulation.setPointer(event.clientX, event.clientY, width, height)
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (motionPreference.matches || modeRef.current !== 'full' || !event.isPrimary) return
      const target = event.target
      if (target instanceof Element && target.closest('a, button, input, select, textarea, [role="button"]')) return
      simulation.triggerShockwave()
    }

    const handlePointerLeave = () => simulation.clearPointer()
    const handleScroll = () => { scrollY = window.scrollY }
    const handleVisibilityChange = () => {
      visible = document.visibilityState === 'visible'
      updateAnimation()
    }
    const handleMotionChange = () => {
      if (motionPreference.matches) {
        simulation.clearPointer()
        drawFrame(sceneTime)
      }
      updateAnimation()
    }
    const handleResize = () => {
      const nextQuality = getInitialAtomQuality(window.innerWidth, window.innerHeight, cores)
      applyQuality(nextQuality)
      resize()
      drawFrame(sceneTime)
    }

    resize()
    canvas.dataset.quality = quality
    observer?.observe(canvas)
    refreshChapterTargets()
    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionPreference.addEventListener('change', handleMotionChange)

    if (motionPreference.matches) drawFrame(sceneTime)
    updateAnimation()

    return () => {
      if (animationFrame !== null) cancelAnimationFrame(animationFrame)
      if (fadeFrame !== null) cancelAnimationFrame(fadeFrame)
      if (paletteRefreshFrameRef.current !== null) cancelAnimationFrame(paletteRefreshFrameRef.current)
      observer?.disconnect()
      chapterObserver?.disconnect()
      observers.clear()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionPreference.removeEventListener('change', handleMotionChange)
      updateAnimationRef.current = () => {}
      refreshPaletteRef.current = () => {}
      crossfadeRef.current = () => {}
      simulationRef.current = null
    }
  }, [])

  return (
    <div className="atom-backdrop" data-mode={mode} data-theme={theme} aria-hidden="true">
      {!useFallback
        ? <canvas ref={canvasRef} className="atom-canvas" />
        : <img className="atom-static-fallback" src="/assets/atom-fallback.svg" alt="" width="1440" height="900" />}
    </div>
  )
}
