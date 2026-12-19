export interface VibrationParameters {
  rpm: number
  frequencyHz: number
  periodSec: number
  angularVelocity: number
  amplitudeInches: number
  amplitudeMm: number
}

export function vibrationParameters(frequencyHz: number): VibrationParameters {
  const rpm = 60 * frequencyHz
  const periodSec = 1 / frequencyHz
  const angularVelocity = 2 * Math.PI * frequencyHz
  const amplitudeInches = 0.002
  return {
    rpm,
    frequencyHz,
    periodSec,
    angularVelocity,
    amplitudeInches,
    amplitudeMm: amplitudeInches * 25.4
  }
}

export const DEFAULT_VIBRATION = vibrationParameters(1720 / 60)

export function formatVibrationParameters(params: VibrationParameters) {
  return {
    rpm: String(Math.round(params.rpm)),
    fHz: params.frequencyHz.toFixed(3),
    periodMs: (params.periodSec * 1000).toFixed(2),
    omega: params.angularVelocity.toFixed(1),
    amplitudeMm: params.amplitudeMm.toFixed(4)
  }
}

export function ringDownEnvelope(timeSec: number, decayRate = 8): number {
  return Math.exp(-decayRate * Math.max(0, timeSec))
}

export function beatFrequency(f1Hz: number, f2Hz: number): number {
  return Math.abs(f1Hz - f2Hz)
}
