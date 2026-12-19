import { describe, expect, it } from 'vitest'
import { beatFrequency, ringDownEnvelope, vibrationParameters } from './vibrationPhysics'

describe('vibration physics', () => {
  it('derives RPM, period and angular velocity from one frequency', () => {
    const values = vibrationParameters(1720 / 60)
    expect(Math.round(values.rpm)).toBe(1720)
    expect(values.periodSec).toBeCloseTo(0.03488, 4)
    expect(values.angularVelocity).toBeCloseTo(180.1, 1)
  })

  it('decays smoothly and returns to one when requested', () => {
    expect(ringDownEnvelope(0)).toBe(1)
    expect(ringDownEnvelope(1)).toBeLessThan(0.001)
  })

  it('returns the absolute beat frequency', () => {
    expect(beatFrequency(28.667, 29.2)).toBeCloseTo(0.533, 3)
  })
})
