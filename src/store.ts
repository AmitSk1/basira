import { useSyncExternalStore } from 'react'

export type TranslitMode = 'show' | 'tap' | 'hide'
export type Theme = 'auto' | 'light' | 'dark'

export interface Answer { pick: string; ok: boolean; tries: number }
export interface ExamState { at: number; picks: Record<string, string>; done: boolean; best: number | null; attempts: number }

export interface State {
  v: 1
  theme: Theme
  translit: TranslitMode
  arabic: boolean
  size: 19 | 20 | 21
  /** העמוד האחרון שנקרא, בצורת hash בלי # */
  last: string | null
  /** מיקום הקריאה בכל עמוד: מספר הפסקה והיסט בפיקסלים */
  pos: Record<string, [number, number]>
  done: Record<string, true>
  words: string[]
  practice: Record<string, Answer>
  exams: Record<string, ExamState>
  mistakes: string[]
}

const KEY = 'basira.v1'

export const initial: State = {
  v: 1, theme: 'auto', translit: 'show', arabic: true, size: 20, last: null,
  pos: {}, done: {}, words: [], practice: {}, exams: {}, mistakes: [],
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
const strings = (x: unknown) => (Array.isArray(x) ? x.filter((i): i is string => typeof i === 'string') : [])
const pickRecord = <T>(x: unknown, ok: (v: unknown) => boolean) =>
  Object.fromEntries(Object.entries(isObj(x) ? x : {}).filter(([, v]) => ok(v))) as Record<string, T>

/** קורא מידע שמור. ערך פגום מוחלף בברירת המחדל ושאר ההתקדמות נשמרת. */
export function parseState(raw: string | null): State {
  let d: unknown
  try { d = JSON.parse(raw ?? '') } catch { return { ...initial } }
  if (!isObj(d)) return { ...initial }
  const oneOf = <T,>(x: unknown, xs: readonly T[], or: T) => (xs.includes(x as T) ? (x as T) : or)
  return {
    v: 1,
    theme: oneOf(d.theme, ['auto', 'light', 'dark'] as const, 'auto'),
    translit: oneOf(d.translit, ['show', 'tap', 'hide'] as const, 'show'),
    arabic: d.arabic !== false,
    size: oneOf(d.size, [19, 20, 21] as const, 20),
    last: typeof d.last === 'string' ? d.last : null,
    pos: pickRecord(d.pos, (v) => Array.isArray(v) && v.length === 2 && v.every(Number.isFinite)),
    done: pickRecord(d.done, (v) => v === true),
    words: strings(d.words),
    practice: pickRecord(d.practice, (v) => isObj(v) && typeof v.pick === 'string' && typeof v.ok === 'boolean' && typeof v.tries === 'number'),
    exams: pickRecord(d.exams, (v) => isObj(v) && Number.isInteger(v.at) && isObj(v.picks) && typeof v.done === 'boolean' && typeof v.attempts === 'number' && (v.best === null || typeof v.best === 'number')),
    mistakes: strings(d.mistakes),
  }
}

// הדפדפן עלול לחסום שמירה מקומית. במקרה כזה הכול עובד עד סגירת הדף.
export let canSave = true
function read(): string | null {
  try { return localStorage.getItem(KEY) } catch { canSave = false; return null }
}

let state = parseState(read())
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())

export const getState = () => state
export function update(patch: Partial<State> | ((s: State) => Partial<State>)) {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { canSave = false }
  emit()
}

if (typeof window !== 'undefined') {
  // לשונית אחרת עדכנה את ההתקדמות
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) { state = parseState(e.newValue); emit() }
  })
}

const subscribe = (f: () => void) => { subs.add(f); return () => void subs.delete(f) }
export const useStore = <T,>(select: (s: State) => T): T =>
  useSyncExternalStore(subscribe, () => select(state), () => select(state))

const without = (xs: string[], x: string) => xs.filter((i) => i !== x)

export const toggleWord = (id: string) =>
  update((s) => ({ words: s.words.includes(id) ? without(s.words, id) : [...s.words, id] }))

const mark = (s: State, id: string, ok: boolean) =>
  ok ? without(s.mistakes, id) : s.mistakes.includes(id) ? s.mistakes : [...s.mistakes, id]

export const answerPractice = (id: string, pick: string, ok: boolean) =>
  update((s) => ({
    practice: { ...s.practice, [id]: { pick, ok, tries: (s.practice[id]?.tries ?? 0) + 1 } },
    mistakes: mark(s, id, ok),
  }))

export const emptyExam: ExamState = { at: 0, picks: {}, done: false, best: null, attempts: 0 }

export const answerExam = (num: number, id: string, pick: string, ok: boolean) =>
  update((s) => {
    const e = s.exams[num] ?? emptyExam
    return { exams: { ...s.exams, [num]: { ...e, picks: { ...e.picks, [id]: pick } } }, mistakes: mark(s, id, ok) }
  })

export const moveExam = (num: number, at: number) =>
  update((s) => ({ exams: { ...s.exams, [num]: { ...(s.exams[num] ?? emptyExam), at } } }))

export const finishExam = (num: number, score: number) =>
  update((s) => {
    const e = s.exams[num] ?? emptyExam
    return { exams: { ...s.exams, [num]: { ...e, done: true, attempts: e.attempts + 1, best: Math.max(e.best ?? 0, score) } } }
  })

export const restartExam = (num: number) =>
  update((s) => ({ exams: { ...s.exams, [num]: { ...(s.exams[num] ?? emptyExam), at: 0, picks: {}, done: false } } }))

export const fixMistake = (id: string) => update((s) => ({ mistakes: without(s.mistakes, id) }))
