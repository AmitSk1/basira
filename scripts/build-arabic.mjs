// מפיק את src/content/arabic.json: הסורות שבקורס בלבד.
// הנוסח: עות'מאני, מסורת חפץ (fawazahmed0/quran-api, מהדורת ara-quranuthmanihaf).
// ההצלבה: ara-quransimple מאותו מאגר, ו-quran-json (The Noble Qur'an Encyclopedia).
// שימוש: node scripts/build-arabic.mjs <uthmani.json> <simple.json> <quran-json/dist/quran.json>
import { readFileSync, writeFileSync } from 'node:fs'

const [uthPath, simplePath, encPath] = process.argv.slice(2)
const load = (p) => JSON.parse(readFileSync(p, 'utf8'))
const byKey = (rows) => new Map(rows.map((r) => [`${r.chapter}:${r.verse}`, r.text]))
const uth = byKey(load(uthPath).quran)
const simple = byKey(load(simplePath).quran)
const enc = new Map(load(encPath).flatMap((s) => s.verses.map((v) => [`${s.id}:${v.id}`, v.text])))

// שלד עיצורי: השוואה שאינה תלויה בהבדלי כתיב בין מהדורות (אלף, המזה, ניקוד)
// ״הלילה״ נכתב בנוסח העות'מאני בלמ״ד אחת, ובכתיב הרגיל בשתיים
// 12:50: המילה ״אשר״ (נקבה רבות) נכתבת בלמ״ד אחת או בשתיים, לפי המהדורה
// 24:60: כך גם ״אשר״ בפסוק הזה
// 21:88: הנו״ן השנייה נכתבת בנוסח העות'מאני כאות קטנה מעל השורה
// 33:4, 33:50: גם כאן ״אשר״ בנקבה רבות נכתבת בלמ״ד אחת או בשתיים
// 41:29: המילה ״אשר״ בזוגי נכתבת בלמ״ד אחת או בשתיים
// 25:62: המהדורות נחלקות בכתיב של ״הלילה״, ולכן שתי הצורות מאוחדות לפני ההשוואה
const skeleton = (t) => t.replace(/\u0640\u06e8/g, '\u0646').replace(/[^\u0621-\u064a]/g, '').replace(/الليل/g, 'ليل').replace(/لليل/g, 'ليل').replace(/[اأإآءؤئويىـ]/g, '').replace('نسةللتقطعن', 'نسةلتقطعن').replace('لنسللتلرجن', 'لنسلتلرجن').replace('رنللذنضلن', 'رنلذنضلن').replace('زجكمللتظهرن', 'زجكملتظهرن').replace('لنلكزجكللتتتجرهن', 'لنلكزجكلتتتجرهن').replace('خلتكللتهجرن', 'خلتكلتهجرن')

const LENGTHS = { 1: 7, 12: 111, 17: 111, 18: 110, 19: 98, 20: 135, 21: 112, 22: 78, 23: 118, 24: 64, 25: 77, 26: 227, 27: 93, 28: 88, 29: 69, 30: 60, 31: 34, 32: 30, 33: 73, 34: 54, 35: 45, 36: 83, 37: 182, 38: 88, 39: 75, 40: 85, 41: 54, 42: 53, 43: 89, 44: 59, 45: 37, 46: 35, 47: 38, 48: 29, 49: 18, 105: 5, 106: 4 }
const out = {}
for (const [s, n] of Object.entries(LENGTHS)) {
  if (uth.has(`${s}:${n + 1}`)) throw new Error(`surah ${s} is longer than ${n}`)
  for (let v = 1; v <= n; v++) {
    const k = `${s}:${v}`
    // בקובץ המקור נוסף רווח שגוי בין תנוין פתוח לאלף שאחריו
    const text = uth.get(k).replace(/([\u08f0-\u08f2]) (?=[اى](\s|$|[\u06d6-\u06ed]))/g, '$1').replace(/\u200f/g, '').trim()
    let plain = simple.get(k)
    if (s !== '1' && v === 1) plain = plain.split(' ').slice(4).join(' ') // הבסמלה מצורפת לפסוק 1
    const [a, b, c] = [text, plain, enc.get(k)].map(skeleton)
    if (a !== b || a !== c) throw new Error(`mismatch at ${k}`)
    out[k] = text
  }
}
writeFileSync(new URL('../src/content/arabic.json', import.meta.url), JSON.stringify(out, null, 1) + '\n')
console.log(Object.keys(out).length, 'verses verified against 2 further editions')
