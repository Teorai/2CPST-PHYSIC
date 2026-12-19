export interface LoadingStep {
  id: string
  weight: number
  done: boolean
}

export class LoadingProgressAggregator {
  private readonly steps: LoadingStep[]
  private displayed = 0

  constructor(weights: Record<string, number>) {
    const total = Object.values(weights).reduce((sum, weight) => sum + weight, 0)
    this.steps = Object.entries(weights).map(([id, weight]) => ({
      id,
      weight: total > 0 ? (weight / total) * 100 : 0,
      done: false
    }))
  }

  complete(id: string): number {
    const step = this.steps.find((item) => item.id === id)
    if (step) step.done = true
    return this.value()
  }

  value(): number {
    const target = this.steps.reduce((sum, step) => sum + (step.done ? step.weight : 0), 0)
    this.displayed = Math.round(Math.max(this.displayed, target))
    if (this.isComplete()) this.displayed = 100
    return this.displayed
  }

  isComplete(): boolean {
    return this.steps.every((step) => step.done)
  }

  smoothedValue(nowTarget: number): number {
    const target = Math.min(100, Math.max(this.displayed, nowTarget))
    this.displayed += (target - this.displayed) * 0.18
    if (this.isComplete() && target >= 100) this.displayed = 100
    return Math.round(this.displayed)
  }
}
