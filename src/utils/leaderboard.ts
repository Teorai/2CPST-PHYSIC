export interface LeaderboardEntry {
  uid: string
  name: string
  group: string
  points: number
  accuracy: number
  stars: number
  xpByModule: Record<string, number>
}

export function deduplicateLeaderboardEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  const byUid = new Map<string, LeaderboardEntry>()
  for (const entry of entries) {
    const current = byUid.get(entry.uid)
    if (!current || entry.points > current.points) byUid.set(entry.uid, entry)
  }

  const byName = new Map<string, LeaderboardEntry>()
  for (const entry of byUid.values()) {
    const normalizedName = entry.name.trim().toLowerCase()
    const key = normalizedName ? `name:${normalizedName}` : `uid:${entry.uid}`
    const current = byName.get(key)
    if (!current || entry.points > current.points) byName.set(key, entry)
  }
  return [...byName.values()]
}
