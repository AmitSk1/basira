/** מזהה פסוק: "49:6" */
export type VerseId = `${number}:${number}`

/**
 * טקסט עם סימון קל. נתמך:
 * **הדגשה**, [[t:מזהה|תווית]] מונח, [[n:49:6|תווית]] הערת רובין,
 * [[v:49:6|תווית]] פסוק, [[s:מזהה|תווית]] מקור חיצוני.
 */
export type Rich = string

/** מי אומר את הדברים. מוצג ללומד כתווית גלויה. */
export type Voice = 'text' | 'tradition' | 'course' | 'today'

export interface Term { id: string; name: string; ar?: string; body: string }

export interface Source {
  id: string
  title: string
  publisher: string
  date?: string
  url: string
  /** האם העמוד נפתח ונקרא בזמן הכנת הפיילוט */
  checked: boolean
  about: string
}

/** הערה של אורי רובין. body הוא סיכום במילות הקורס, לא העתקה. */
export interface RubinNote {
  id: VerseId
  /** עמוד במהדורת 2005 */
  page: string
  /** עמוד בקובץ, נספר מ-1 */
  pdf: string
  title: string
  body: Rich
  /** מה אין להסיק מן ההערה */
  limit?: Rich
}

export type Block =
  | { k: 'p'; voice?: Voice; t: Rich }
  | { k: 'h'; t: string }
  /** ציטוט קצר מתרגום רובין */
  | { k: 'quote'; v: VerseId; t: string; page: number }
  | { k: 'more'; title: string; body: Rich[] }
  | { k: 'compare'; title: string; intro?: Rich; sides: { title: string; points: Rich[] }[]; outro?: Rich }
  | { k: 'case'; title: string; status: 'documented' | 'invented'; body: Rich[] }
  | { k: 'timeline'; title: string; items: { when: string; what: Rich }[]; note?: Rich }

export interface Word {
  id: string
  ar: string
  tr: string
  he: string
  /** צורת מילון */
  lemma: string
  lemmaTr: string
  lemmaHe: string
  root: string
  register: string
  example?: { ar: string; tr: string; he: string; note?: string }
}

export type Skill = 'הבנה' | 'פרשנות' | 'השלכות' | 'מקרה חדש' | 'ציטוט' | 'אוצר מילים'

export type Ref =
  | { k: 'verse'; id: VerseId }
  | { k: 'note'; id: VerseId }
  | { k: 'source'; id: string }

export interface Option { id: 'a' | 'b' | 'c' | 'd'; t: string; why: string }

export interface Question {
  id: string
  skill: Skill
  q: string
  options: [Option, Option, Option, Option]
  correct: Option['id']
  refs: Ref[]
}

export interface Unit {
  id: string
  from: number
  to: number
  title: string
  lead: Rich
  blocks: Block[]
  adds: Rich
  words: Word[]
  practice: Question[]
}

export interface Analyst {
  subject: Rich
  said: Rich[]
  origin: Rich[]
  tradition: Rich[]
  today: Rich[]
  hypotheses: [{ title: string; body: Rich }, { title: string; body: Rich }]
  missing: Rich[]
}

export interface Surah {
  num: number
  verses: number
  name: string
  ar: string
  tr: string
  meaning: string
  alias?: string
  /** עמודי הסורה בספר */
  pages: string
  blurb: string
  minutes: number
  question: string
  intro: Block[]
  /** הסבר עברי עצמאי לכל פסוק, לפי מספר */
  gloss: Record<number, string>
  /** תעתיק מלא לפסוקים, כשיש */
  verseTr?: Record<number, string>
  units: Unit[]
  analyst: Analyst
  ending: {
    /** הסורה כולה כרצף אחד, מן הפסוק הראשון עד האחרון */
    story: { from: number; to: number; title: string; body: Rich[] }[]
    /** הקשר למזרח התיכון היום */
    now: { title: string; body: Rich[] }[]
    happened: Rich[]
    implications: Rich[]
    today: Rich[]
    quotes: { v: VerseId; t: string; why: string; page: number }[]
  }
  exam: Question[]
}
