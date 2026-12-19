import { describe, expect, it } from 'vitest'
import {
  AtomSimulation,
  adjustAtomQuality,
  getInitialAtomQuality,
  projectAtomPoint
} from './atomSimulation'

describe('atom scene geometry and quality', () => {
  it('projects orbital depth and tilt with perspective', () => {
    const front = projectAtomPoint(Math.PI / 2, 120, Math.PI / 2, 0, 0, 0, 0)
    const side = projectAtomPoint(Math.PI / 2, 120, 0, 0, 0, 0, 0)
    const tilted = projectAtomPoint(Math.PI / 2, 120, Math.PI / 2, 0, 0.3, 0, 0)

    expect(front.depth).toBeGreaterThan(100)
    expect(side.depth).toBeCloseTo(0, 4)
    expect(tilted.depth).not.toBeCloseTo(front.depth, 1)
  })

  it('chooses a restrained tier for small and low-core viewports', () => {
    expect(getInitialAtomQuality(375, 812, 8)).toBe('low')
    expect(getInitialAtomQuality(1024, 768, 4)).toBe('medium')
    expect(getInitialAtomQuality(1440, 900, 8)).toBe('high')
    expect(adjustAtomQuality('high', 28)).toBe('medium')
    expect(adjustAtomQuality('low', 12)).toBe('medium')
  })

  it('keeps projected orbit coordinates finite and responds to pointer spring input', () => {
    const simulation = new AtomSimulation(96)
    simulation.setPointer(600, 100, 800, 600)
    for (let frame = 0; frame < 60; frame += 1) {
      simulation.step(1 / 60, false, 400, 300, 180)
    }
    simulation.projectFrame(400, 300, 180, 1, 3, false)

    expect(Array.from(simulation.orbitPositions).every(Number.isFinite)).toBe(true)
    expect(Array.from(simulation.orbitDepths).some((depth) => depth > 0)).toBe(true)
    expect(simulation.orbitPhases[0]).not.toBeCloseTo(0.22, 2)
  })
})
