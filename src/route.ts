import { useSyncExternalStore } from 'react'
import { surahByNum } from './content'
import type { Surah } from './content/types'

export type Page = { k: 'intro' } | { k: 'unit'; i: number } | { k: 'analyst' } | { k: 'ending' } | { k: 'exam' }
export type Route = { k: 'home' } | { k: 'me' } | { k: 'about' } | { k: 'read'; surah: Surah; page: Page }

export const pageSlug = (p: Page) => (p.k === 'unit' ? String(p.i + 1) : p.k)
export const hrefOf = (num: number, p: Page) => `s${num}-${pageSlug(p)}`

export const pagesOf = (s: Surah): Page[] => [
  { k: 'intro' }, ...s.units.map((_, i): Page => ({ k: 'unit', i })), { k: 'analyst' }, { k: 'ending' }, { k: 'exam' },
]

export function parseRoute(hash: string): Route {
  const h = hash.replace(/^#/, '')
  if (h === 'me' || h === 'about') return { k: h }
  const m = /^s(\d+)-(\w+)$/.exec(h)
  const surah = m && surahByNum.get(Number(m[1]))
  const page = surah && pagesOf(surah).find((p) => pageSlug(p) === m[2])
  return surah && page ? { k: 'read', surah, page } : { k: 'home' }
}

// קישור פנימי מתחיל בראש העמוד. רענון, ״אחורה״ ו״המשך קריאה״ חוזרים למקום השמור.
let resume = true
export const takeResume = () => { const r = resume; resume = true; return r }
export function go(to: string, opts?: { resume?: boolean }) {
  if (location.hash.replace(/^#/, '') === to) return
  resume = opts?.resume ?? false
  location.hash = to
}

const subscribe = (f: () => void) => { window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }
export const useHash = () => useSyncExternalStore(subscribe, () => location.hash)
