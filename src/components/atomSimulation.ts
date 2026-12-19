export type AtomQuality = 'high' | 'medium' | 'low'

export interface AtomQualityProfile {
  samples: number
  strokes: number
  bokeh: number
  bloom: boolean
  bloomScale: number
  grain: boolean
}

export const ATOM_QUALITY: Record<AtomQuality, AtomQualityProfile> = {
  high: { samples: 144, strokes: 4, bokeh: 12, bloom: true, bloomScale: 0.5, grain: true },
  medium: { samples: 96, strokes: 3, bokeh: 9, bloom: true, bloomScale: 0.35, grain: false },
  low: { samples: 64, strokes: 1, bokeh: 6, bloom: false, bloomScale: 0, grain: false }
}

const ORBIT_COUNT = 3
const MAX_STROKES = 4
const TAU = Math.PI * 2
const ORBIT_INCLINATIONS = [0.96, 0.62, 1.18]
const ORBIT_AZIMUTHS = [0, Math.PI / 3, (Math.PI * 2) / 3]
const ORBIT_SPEEDS = [0.34, -0.27, 0.22]
const ORBIT_INITIAL_PHASES = [0.22, 2.31, 4.47]
const STROKE_RADIUS_OFFSETS = [-0.015, -0.005, 0.005, 0.015]
const CHAPTER_COUNT = 6
const SPRING_STIFFNESS = 24
const SPRING_DAMPING = 2 * Math.sqrt(SPRING_STIFFNESS)
const CAMERA_DISTANCE = 1650

export function getInitialAtomQuality(width: number, height: number, cores: number): AtomQuality {
  if (cores <= 2 || Math.min(width, height) < 420) return 'low'
  if (cores <= 4 || width < 900 || height < 600) return 'medium'
  return 'high'
}

export function adjustAtomQuality(quality: AtomQuality, frameTimeMs: number): AtomQuality {
  if (frameTimeMs > 25) return quality === 'high' ? 'medium' : 'low'
  if (frameTimeMs < 16) return quality === 'low' ? 'medium' : 'high'
  return quality
}

function writeProjectedPoint(
  output: Float32Array,
  offset: number,
  cosAngle: number,
  sinAngle: number,
  radius: number,
  cosInclination: number,
  sinInclination: number,
  cosAzimuth: number,
  sinAzimuth: number,
  cosRotationX: number,
  sinRotationX: number,
  cosRotationY: number,
  sinRotationY: number,
  cosPrecession: number,
  sinPrecession: number
): number {
  const localX = radius * cosAngle
  const localY = radius * sinAngle * cosInclination
  const localZ = radius * sinAngle * sinInclination
  const azimuthX = localX * cosAzimuth - localY * sinAzimuth
  const azimuthY = localX * sinAzimuth + localY * cosAzimuth
  const precessedX = azimuthX * cosPrecession - azimuthY * sinPrecession
  const precessedY = azimuthX * sinPrecession + azimuthY * cosPrecession
  const tiltedX = precessedX * cosRotationY + localZ * sinRotationY
  const tiltedZ = -precessedX * sinRotationY + localZ * cosRotationY
  const projectedY = precessedY * cosRotationX - tiltedZ * sinRotationX
  const depth = precessedY * sinRotationX + tiltedZ * cosRotationX
  const perspective = CAMERA_DISTANCE / (CAMERA_DISTANCE - depth)

  output[offset] = tiltedX * perspective
  output[offset + 1] = projectedY * perspective
  return depth
}

export function projectAtomPoint(
  angle: number,
  radius: number,
  inclination: number,
  azimuth: number,
  rotationX: number,
  rotationY: number,
  precession: number
): { x: number; y: number; depth: number } {
  const output = new Float32Array(2)
  const depth = writeProjectedPoint(
    output,
    0,
    Math.cos(angle),
    Math.sin(angle),
    radius,
    Math.cos(inclination),
    Math.sin(inclination),
    Math.cos(azimuth),
    Math.sin(azimuth),
    Math.cos(rotationX),
    Math.sin(rotationX),
    Math.cos(rotationY),
    Math.sin(rotationY),
    Math.cos(precession),
    Math.sin(precession)
  )
  return { x: output[0], y: output[1], depth }
}

export class AtomSimulation {
  private sampleCos = new Float32Array(0)
  private sampleSin = new Float32Array(0)
  private positions = new Float32Array(0)
  private depths = new Float32Array(0)
  private samples = 0
  private phases = new Float32Array(ORBIT_INITIAL_PHASES)
  private chapterWeights = new Float32Array(CHAPTER_COUNT)
  private chapterTarget = 0
  private tiltX = 0
  private tiltY = 0
  private velocityX = 0
  private velocityY = 0
  private pointerX = 0.5
  private pointerY = 0.5
  private pointerClientX = -10000
  private pointerClientY = -10000
  private hasPointer = false
  private shockwaveAge = -1
  private proximity = 0
  private bossLevel = false

  constructor(samples: number) {
    this.chapterWeights[0] = 1
    this.setResolution(samples)
  }

  setResolution(samples: number): void {
    this.samples = samples
    this.sampleCos = new Float32Array(samples)
    this.sampleSin = new Float32Array(samples)
    this.positions = new Float32Array(ORBIT_COUNT * MAX_STROKES * samples * 2)
    this.depths = new Float32Array(ORBIT_COUNT * MAX_STROKES * samples)
    for (let sample = 0; sample < samples; sample += 1) {
      const angle = sample / samples * TAU
      this.sampleCos[sample] = Math.cos(angle)
      this.sampleSin[sample] = Math.sin(angle)
    }
  }

  setPointer(clientX: number, clientY: number, width: number, height: number): void {
    this.pointerX = Math.max(0, Math.min(1, clientX / Math.max(1, width)))
    this.pointerY = Math.max(0, Math.min(1, clientY / Math.max(1, height)))
    this.pointerClientX = clientX
    this.pointerClientY = clientY
    this.hasPointer = true
  }

  clearPointer(): void {
    this.hasPointer = false
    this.pointerClientX = -10000
    this.pointerClientY = -10000
  }

  setChapter(chapterId: string | null): void {
    const match = chapterId?.match(/\d+/)
    const chapter = match ? Math.min(5, Number(match[0])) : 0
    this.chapterTarget = Number.isFinite(chapter) ? chapter : 0
    this.bossLevel = chapterId?.toLowerCase().includes('boss') ?? false
  }

  triggerShockwave(): void {
    this.shockwaveAge = 0
  }

  step(delta: number, calm: boolean, centerX: number, centerY: number, radius: number): void {
    const maxTilt = calm ? 0.045 : 0.27
    const targetX = this.hasPointer ? -(this.pointerY - 0.5) * 2 * maxTilt : 0
    const targetY = this.hasPointer ? (this.pointerX - 0.5) * 2 * maxTilt : 0
    const accelerationX = SPRING_STIFFNESS * (targetX - this.tiltX) - SPRING_DAMPING * this.velocityX
    const accelerationY = SPRING_STIFFNESS * (targetY - this.tiltY) - SPRING_DAMPING * this.velocityY
    this.velocityX += accelerationX * delta
    this.velocityY += accelerationY * delta
    this.tiltX += this.velocityX * delta
    this.tiltY += this.velocityY * delta

    const dx = this.pointerClientX - centerX
    const dy = this.pointerClientY - centerY
    const distance = Math.sqrt(dx * dx + dy * dy)
    const proximityRange = Math.max(200, radius * 1.25)
    const normalizedDistance = Math.min(1, distance / proximityRange)
    const falloff = 1 - normalizedDistance * normalizedDistance * (3 - 2 * normalizedDistance)
    this.proximity += (falloff - this.proximity) * Math.min(1, delta * 4)

    const speedScale = (calm ? 0.48 : 1) * (1 + this.proximity * (calm ? 0.1 : 0.34))
    for (let orbit = 0; orbit < ORBIT_COUNT; orbit += 1) {
      const phase = this.phases[orbit]
      const keplerLikeSpeed = 1 + 0.14 * Math.cos(phase)
      this.phases[orbit] = (phase + ORBIT_SPEEDS[orbit] * keplerLikeSpeed * speedScale * delta + TAU) % TAU
    }

    const chapterBlend = 1 - Math.exp(-delta / 0.85)
    for (let chapter = 0; chapter < CHAPTER_COUNT; chapter += 1) {
      const target = chapter === this.chapterTarget ? 1 : 0
      this.chapterWeights[chapter] += (target - this.chapterWeights[chapter]) * chapterBlend
    }

    if (this.shockwaveAge >= 0) {
      this.shockwaveAge += delta
      if (this.shockwaveAge > 2.4) this.shockwaveAge = -1
    }

  }

  projectFrame(
    centerX: number,
    centerY: number,
    radius: number,
    time: number,
    strokeCount: number,
    calm: boolean
  ): void {
    const precession = calm ? time * 0.012 : time * 0.028
    const sway = calm ? 0 : Math.sin(time * 0.11) * 0.012
    const rotationX = this.tiltX + sway
    const rotationY = this.tiltY + Math.cos(time * 0.09) * (calm ? 0 : 0.01)
    const cosRotationX = Math.cos(rotationX)
    const sinRotationX = Math.sin(rotationX)
    const cosRotationY = Math.cos(rotationY)
    const sinRotationY = Math.sin(rotationY)
    const cosPrecession = Math.cos(precession)
    const sinPrecession = Math.sin(precession)
    const shockFlex = this.shockwaveAge < 0
      ? 0
      : Math.sin(this.shockwaveAge * 13) * Math.exp(-this.shockwaveAge * 2.8) * 0.018

    for (let orbit = 0; orbit < ORBIT_COUNT; orbit += 1) {
      const orbitRadius = radius * (1 - orbit * 0.075) * (1 + shockFlex)
      const inclination = ORBIT_INCLINATIONS[orbit]
      const azimuth = ORBIT_AZIMUTHS[orbit] + precession * 0.22
      const cosInclination = Math.cos(inclination)
      const sinInclination = Math.sin(inclination)
      const cosAzimuth = Math.cos(azimuth)
      const sinAzimuth = Math.sin(azimuth)
      const orbitOffset = orbit * MAX_STROKES * this.samples
      for (let stroke = 0; stroke < strokeCount; stroke += 1) {
        const strokeRadius = orbitRadius * (1 + (strokeCount === 1 ? 0 : STROKE_RADIUS_OFFSETS[stroke]))
        const positionOffset = (orbitOffset + stroke * this.samples) * 2
        const depthOffset = orbitOffset + stroke * this.samples
        for (let sample = 0; sample < this.samples; sample += 1) {
          const depth = writeProjectedPoint(
            this.positions,
            positionOffset + sample * 2,
            this.sampleCos[sample],
            this.sampleSin[sample],
            strokeRadius,
            cosInclination,
            sinInclination,
            cosAzimuth,
            sinAzimuth,
            cosRotationX,
            sinRotationX,
            cosRotationY,
            sinRotationY,
            cosPrecession,
            sinPrecession
          )
          this.positions[positionOffset + sample * 2] += centerX
          this.positions[positionOffset + sample * 2 + 1] += centerY
          this.depths[depthOffset + sample] = depth / Math.max(1, radius)
        }
      }
    }
  }

  get pointCount(): number { return this.samples }
  get orbitPhases(): Float32Array { return this.phases }
  get orbitPositions(): Float32Array { return this.positions }
  get orbitDepths(): Float32Array { return this.depths }
  get chapterMix(): Float32Array { return this.chapterWeights }
  get shockwaveTime(): number { return this.shockwaveAge }
  get cursorProximity(): number { return this.proximity }
  get hasBossTint(): boolean { return this.bossLevel }
  get pointerTiltX(): number { return this.tiltX }
  get pointerTiltY(): number { return this.tiltY }
}
