import { describe, expect, it } from 'vitest'
import arabic from '../../src/content/arabic.json'
import { arabicOf, questionById, surahs, unitOfVerse, wordById } from '../../src/content'
import { noteById, notes } from '../../src/content/notes'
import { sourceById } from '../../src/content/sources'
import { termById } from '../../src/content/terms'
import type { Question, VerseId } from '../../src/content/types'
import { stableOrder } from '../../src/shuffle'
import { tokenize } from '../../src/ui/Rich'

const LENGTHS: Record<number, number> = { 1: 7, 105: 5, 106: 4, 12: 111, 17: 111, 18: 110, 19: 98, 20: 135, 21: 112, 22: 78, 23: 118, 24: 64, 25: 77, 26: 227, 27: 93, 28: 88, 29: 69, 30: 60, 31: 34, 32: 30, 33: 73, 34: 54, 35: 45, 36: 83, 37: 182, 38: 88, 39: 75, 40: 85, 41: 54, 42: 53, 43: 89, 44: 59, 45: 37, 46: 35, 47: 38, 49: 18, 48: 29 }
const questions = [...questionById.values()].map((e) => e.question)

/** כל המחרוזות בתוך אובייקט תוכן */
const strings = (x: unknown): string[] =>
  typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(strings) : []
const allText = strings([surahs, notes])

describe('היקף הקורס', () => {
  it('סדר הלימוד, ואין פסוקים בערבית שאינם בקורס', () => {
    expect(surahs.map((s) => s.num)).toEqual([1, 105, 106, 12, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49, 48])
    expect(Object.keys(arabic)).toHaveLength(Object.values(LENGTHS).reduce((a, b) => a + b, 0))
  })
})

describe.each(surahs)('סורה $num', (s) => {
  it('היחידות רציפות, בלי חורים ובלי כפל', () => {
    expect(s.verses).toBe(LENGTHS[s.num])
    expect(s.units.flatMap((u) => Array.from({ length: u.to - u.from + 1 }, (_, i) => u.from + i)))
      .toEqual(Array.from({ length: s.verses }, (_, i) => i + 1))
  })
  it('לכל פסוק יש ערבית והסבר', () => {
    for (let v = 1; v <= s.verses; v++) {
      expect(arabicOf(`${s.num}:${v}`)).not.toBe('')
      expect(s.gloss[v]?.length).toBeGreaterThan(10)
    }
    expect(Object.keys(s.gloss)).toHaveLength(s.verses)
  })
  it('3–5 מילים ולפחות שאלה אחת בכל יחידה', () => {
    for (const u of s.units) {
      expect(u.words.length, u.id).toBeGreaterThanOrEqual(3)
      expect(u.words.length, u.id).toBeLessThanOrEqual(5)
      expect(u.practice.length, u.id).toBeGreaterThanOrEqual(1)
    }
  })
  it('הסיכום מספר את הסורה כולה, מן הפסוק הראשון עד האחרון, ומחבר אותה להיום', () => {
    let at = 0
    for (const c of s.ending.story) { expect(c.from, c.title).toBe(at + 1); expect(c.to).toBeGreaterThanOrEqual(c.from); at = c.to }
    expect(at).toBe(s.verses)
    expect(s.ending.now.length).toBeGreaterThanOrEqual(3)
  })
  it('שמונה שאלות במבחן שמכסות את כל התחומים', () => {
    expect(s.exam).toHaveLength(8)
    expect(new Set(s.exam.map((q) => q.skill))).toEqual(new Set(['הבנה', 'פרשנות', 'השלכות', 'מקרה חדש', 'ציטוט', 'אוצר מילים']))
    expect(new Set([...s.exam, ...s.units.flatMap((u) => u.practice)].map((q) => q.q)).size).toBe(8 + s.units.flatMap((u) => u.practice).length)
  })
  it('כל ציטוט בטווח היחידה ובעמודי הסורה', () => {
    const [from, to = from] = s.pages.split('–').map(Number) as [number, number?]
    for (const u of s.units) for (const b of u.blocks) if (b.k === 'quote') {
      const v = Number(b.v.split(':')[1])
      expect(b.v.startsWith(`${s.num}:`) && v >= u.from && v <= u.to, `${u.id} ${b.v}`).toBe(true)
      expect(b.page >= from && b.page <= to!, b.v).toBe(true)
    }
  })
})

describe('שאלות', () => {
  it('מזהים ייחודיים', () => {
    const n = surahs.reduce((a, s) => a + s.exam.length + s.units.reduce((b, u) => b + u.practice.length, 0), 0)
    expect(questions).toHaveLength(n)
  })
  it.each(questions.map((q) => [q.id, q] as [string, Question]))('%s: ארבע חלופות, הסבר לכל אחת ומראה מקום', (_, q) => {
    expect(new Set(q.options.map((o) => o.id))).toEqual(new Set(['a', 'b', 'c', 'd']))
    expect(new Set(q.options.map((o) => o.t)).size).toBe(4)
    expect(new Set(q.options.map((o) => o.why)).size).toBe(4)
    for (const o of q.options) {
      expect(o.why.length).toBeGreaterThan(20)
      expect(o.why.startsWith('נכון.') || o.why.startsWith('נכון,')).toBe(o.id === q.correct)
    }
    expect(q.refs.length).toBeGreaterThan(0)
    for (const r of q.refs) {
      if (r.k === 'verse') expect(unitOfVerse(r.id), r.id).toBeDefined()
      else expect((r.k === 'note' ? noteById : sourceById).has(r.id), r.id).toBe(true)
    }
  })
  it('אורך החלופה ומיקומה אינם מסגירים את התשובה', () => {
    const longest = questions.filter((q) => {
      const right = q.options.find((o) => o.id === q.correct)!.t.length
      return q.options.every((o) => o.id === q.correct || o.t.length < right)
    })
    expect(longest.length / questions.length, longest.map((q) => q.id).join()).toBeLessThanOrEqual(0.35)
    const at = [0, 0, 0, 0]
    for (const q of questions) at[stableOrder(q.id, q.options).findIndex((o) => o.id === q.correct)]!++
    for (const n of at) expect(n, at.join()).toBeGreaterThanOrEqual(questions.length * 0.12)
  })
  it('הערבוב קבוע', () => {
    for (const q of questions) expect(stableOrder(q.id, q.options)).toEqual(stableOrder(q.id, [...q.options].reverse()))
  })
})

describe('הפניות וטקסט', () => {
  it('כל הפניה בתוך הטקסט מצביעה על משהו קיים', () => {
    const maps = { t: termById, n: noteById, s: sourceById }
    for (const t of allText) for (const tok of tokenize(t)) {
      if (tok.k !== 'ref') { expect(tok.t, t).not.toMatch(/\[\[|\]\]|\*\*/); continue }
      expect(tok.kind === 'v' ? unitOfVerse(tok.id as VerseId) : maps[tok.kind].has(tok.id), `${tok.kind}:${tok.id}`).toBeTruthy()
    }
  })
  it('לכל הערה עמוד בספר ועמוד בקובץ שמתאימים זה לזה', () => {
    for (const n of notes) {
      const [page, pdf] = [n.page, n.pdf].map((x) => Number(x.split('–')[0])) as [number, number]
      expect(pdf - page, n.id).toBe(17)
      expect(unitOfVerse(n.id), n.id).toBeDefined()
    }
  })
  it('מקור שלא נבדק אינו משמש בשום שיעור או מבחן', () => {
    const unchecked = [...sourceById.values()].filter((s) => !s.checked).map((s) => s.id)
    for (const id of unchecked) {
      expect(allText.some((t) => t.includes(`[[s:${id}|`))).toBe(false)
      expect(questions.some((q) => q.refs.some((r) => r.k === 'source' && r.id === id))).toBe(false)
    }
  })
  it('כרטיסי מילים מלאים, ואין ערבוב של ערבית ועברית באותה מילה', () => {
    for (const { word: w } of wordById.values()) {
      expect(w.ar).toMatch(/[\u064b-\u0652\u0670]/)
      expect(w.tr, w.id).toMatch(/[\u05b0-\u05bc]/)
      for (const f of [w.he, w.lemma, w.lemmaTr, w.lemmaHe, w.root, w.register]) expect(f).not.toBe('')
    }
    for (const t of allText) expect(t).not.toMatch(/[א-ת\u05b0-\u05c7][\u0600-\u06ff]|[\u0600-\u06ff][א-ת\u05b0-\u05c7]/)
  })
})
