import arabic from './arabic.json' with { type: 'json' }
import { surah1 } from './surah1'
import { surah105 } from './surah105'
import { surah106 } from './surah106'
import { surah12 } from './surah12'
import { surah17 } from './surah17'
import { surah18 } from './surah18'
import { surah19 } from './surah19'
import { surah20 } from './surah20'
import { surah21 } from './surah21'
import { surah22 } from './surah22'
import { surah23 } from './surah23'
import { surah24 } from './surah24'
import { surah25 } from './surah25'
import { surah26 } from './surah26'
import { surah27 } from './surah27'
import { surah28 } from './surah28'
import { surah29 } from './surah29'
import { surah30 } from './surah30'
import { surah31 } from './surah31'
import { surah32 } from './surah32'
import { surah33 } from './surah33'
import { surah34 } from './surah34'
import { surah35 } from './surah35'
import { surah36 } from './surah36'
import { surah37 } from './surah37'
import { surah38 } from './surah38'
import { surah39 } from './surah39'
import { surah40 } from './surah40'
import { surah41 } from './surah41'
import { surah42 } from './surah42'
import { surah43 } from './surah43'
import { surah44 } from './surah44'
import { surah45 } from './surah45'
import { surah46 } from './surah46'
import { surah47 } from './surah47'
import { surah48 } from './surah48'
import { surah49 } from './surah49'
import type { Question, Surah, Unit, VerseId, Word } from './types'

/** לפי סדר הלימוד המוצע: תפילת הפתיחה, מכה שלפני האסלאם, סיפור יוסף, המסע לירושלים, ואז הקהילה במדינה. */
export const surahs: Surah[] = [surah1, surah105, surah106, surah12, surah17, surah18, surah19, surah20, surah21, surah22, surah23, surah24, surah25, surah26, surah27, surah28, surah29, surah30, surah31, surah32, surah33, surah34, surah35, surah36, surah37, surah38, surah39, surah40, surah41, surah42, surah43, surah44, surah45, surah46, surah47, surah49, surah48]

export const surahByNum = new Map<number, Surah>(surahs.map((s) => [s.num, s]))
export const arabicOf = (id: VerseId): string => (arabic as Record<string, string>)[id] ?? ''

export function parseVerse(id: VerseId) {
  const [s, v] = id.split(':').map(Number) as [number, number]
  return { s, v }
}

export function unitOfVerse(id: VerseId): { surah: Surah; unit: Unit; index: number } | undefined {
  const { s, v } = parseVerse(id)
  const surah = surahByNum.get(s)
  const index = surah?.units.findIndex((u) => v >= u.from && v <= u.to) ?? -1
  const unit = surah?.units[index]
  return surah && unit ? { surah, unit, index } : undefined
}

export interface WordEntry { word: Word; surah: Surah; unit: Unit; index: number }
export const wordById = new Map<string, WordEntry>(
  surahs.flatMap((surah) => surah.units.flatMap((unit, index) => unit.words.map((word) => [word.id, { word, surah, unit, index }] as const))),
)

export interface QuestionEntry { question: Question; surah: Surah; kind: 'practice' | 'exam'; unitIndex: number }
export const questionById = new Map<string, QuestionEntry>(
  surahs.flatMap((surah) => [
    ...surah.units.flatMap((u, unitIndex) => u.practice.map((question) => [question.id, { question, surah, kind: 'practice' as const, unitIndex }] as const)),
    ...surah.exam.map((question) => [question.id, { question, surah, kind: 'exam' as const, unitIndex: -1 }] as const),
  ]),
)
