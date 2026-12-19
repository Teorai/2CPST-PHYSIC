import { describe, expect, it } from 'vitest'
import { buildChallengeCard } from './challengeCard'

describe('Challenge card', () => {
  it('creates trilingual cards with Western time digits', () => {
    expect(buildChallengeCard({ language: 'fr', displayName: 'Test User', group: 'Groupe 01', levelTitle: 'Pendule', stars: 3, bestTimeSec: 65, siteUrl: 'https://example.test' })).toContain('01:05')
  })

  it('never includes email or matricule', () => {
    const card = buildChallengeCard({ language: 'en', displayName: 'Test User', group: 'Groupe 01', levelTitle: 'Spring', stars: 2, bestTimeSec: 30, siteUrl: 'https://example.test' })
    expect(card).not.toContain('@')
    expect(card).not.toMatch(/\d{8}/)
  })
})
