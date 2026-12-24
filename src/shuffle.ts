/** FNV-1a: ערבוב קבוע לפי מזהה, כך שהסדר זהה בכל טעינה */
function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13
  return h >>> 0
}

export const stableOrder = <T extends { id: string }>(seed: string, items: readonly T[]): T[] =>
  [...items].sort((a, b) => hash(`${seed}/${a.id}`) - hash(`${seed}/${b.id}`) || a.id.localeCompare(b.id))
