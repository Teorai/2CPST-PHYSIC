import { describe, expect, it } from 'vitest'
import { getModule, MODULES } from './modules'

describe('module registry', () => {
  it('contains an active Physique 03 and coming-soon Physique 04', () => {
    expect(MODULES.map((module) => [module.id, module.status])).toEqual([
      ['physique_03', 'active'],
      ['physique_04', 'coming_soon']
    ])
  })

  it('resolves registered background scenes', () => {
    expect(getModule('physique_03').backgroundScene).toBe('vibrationLab')
    expect(getModule('physique_04').backgroundScene).toBe('electromagnetismOptics')
  })
})
