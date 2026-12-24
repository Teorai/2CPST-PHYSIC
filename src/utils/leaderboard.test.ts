import { describe, expect, it } from 'vitest'
import { deduplicateLeaderboardEntries, type LeaderboardEntry } from './leaderboard'

const entry = (uid: string, name: string, points: number): LeaderboardEntry => ({
  uid,
  name,
  group: 'Groupe 01',
  points,
  accuracy: 0,
  stars: 0,
  xpByModule: {}
})

describe('deduplicateLeaderboardEntries', () => {
  it('deduplicates by uid and normalized name while retaining the highest XP entry', () => {
    const result = deduplicateLeaderboardEntries([
      entry('uid-1', 'Fayçal Benessalah', 120),
      entry('uid-1', 'Fayçal Benessalah', 150),
      entry('uid-2', '  fayçal benessalah ', 180),
      entry('uid-3', 'Other Student', 90)
    ])

    expect(result).toEqual([
      entry('uid-2', '  fayçal benessalah ', 180),
      entry('uid-3', 'Other Student', 90)
    ])
  })
})
