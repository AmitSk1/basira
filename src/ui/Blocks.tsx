import type { Block, Surah, VerseId, Voice, Word } from '../content/types'
import { arabicOf, parseVerse } from '../content'
import { toggleWord, useStore } from '../store'
import { useState } from 'react'
import { Bookmark } from './icons'
import { usePanel } from './panel'
import { Rich, Txt } from './Rich'

export const VOICES: Record<Voice, { name: string; about: string }> = {
  text: { name: 'מתוך הפסוקים', about: 'מה שכתוב בטקסט עצמו, במילים שלנו.' },
  tradition: { name: 'מסורת ופרשנות', about: 'מה שמוסרים פרשנים וחדית׳ים. לא חלק מן הפסוק.' },
  course: { name: 'הערכת הקורס', about: 'ניתוח שכתבנו אנחנו. אפשר לחלוק עליו.' },
  today: { name: 'בימינו', about: 'שימוש מודרני בפסוק או במילה.' },
}

const toArabicDigits = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]!)

export function Arabic({ id, className = '' }: { id: VerseId; className?: string }) {
  const { v } = parseVerse(id)
  return (
    <p className={`quran ${className}`} lang="ar" dir="rtl">
      {arabicOf(id)} <span className="ayah-end" aria-hidden="true">{'\u06dd' + toArabicDigits(v)}</span>
    </p>
  )
}

/** תעתיק לפי מצב התצוגה: מוצג תמיד, נחשף בלחיצה, או מוסתר */
export function Translit({ children, className = '' }: { children: string; className?: string }) {
  const mode = useStore((s) => s.translit)
  const [shown, setShown] = useState(false)
  if (mode === 'hide') return null
  if (mode === 'tap' && !shown) return <button type="button" className={`reveal ${className}`} onClick={() => setShown(true)}>הצגת ההגייה</button>
  return <span className={`translit ${className}`}>{children}</span>
}

export function VerseText({ surah, v }: { surah: Surah; v: number }) {
  const showArabic = useStore((s) => s.arabic)
  const tr = surah.verseTr?.[v]
  return (
    <div className="verse" data-a>
      <bdi className="verse-num" dir="ltr" aria-label={`פסוק ${v}`}>{v}</bdi>
      <div>
        {showArabic && <Arabic id={`${surah.num}:${v}`} />}
        {tr && <p className="verse-tr"><Translit>{tr}</Translit></p>}
        <p className="gloss"><Txt>{surah.gloss[v] ?? ''}</Txt></p>
      </div>
    </div>
  )
}

export function SaveWord({ word }: { word: Word }) {
  const on = useStore((s) => s.words.includes(word.id))
  return (
    <button type="button" className="icon-btn save" aria-pressed={on} aria-label={on ? `הסרת ״${word.he}״ מהמילים שלי` : `שמירת ״${word.he}״ במילים שלי`} onClick={() => toggleWord(word.id)}>
      <Bookmark on={on} />
    </button>
  )
}

export function WordCard({ word }: { word: Word }) {
  const { open } = usePanel()
  return (
    <li className="word">
      <button type="button" className="word-main" aria-haspopup="dialog" onClick={() => open({ k: 'word', id: word.id })}>
        <span className="word-ar" lang="ar" dir="rtl">{word.ar}</span>
        <span className="word-he">{word.he}</span>
      </button>
      <Translit className="word-tr">{word.tr}</Translit>
      <SaveWord word={word} />
    </li>
  )
}

function BlockView({ b }: { b: Block }) {
  const { open } = usePanel()
  switch (b.k) {
    case 'h': return <h2 className="block-h" data-a>{b.t}</h2>
    case 'p': return (
      <div className={`para${b.voice ? ` voice voice-${b.voice}` : ''}`} data-a>
        {b.voice && <span className="voice-tag">{VOICES[b.voice].name}</span>}
        <p><Rich>{b.t}</Rich></p>
      </div>
    )
    case 'quote': return (
      <figure className="quote" data-a>
        <blockquote>{b.t}</blockquote>
        <figcaption>
          <button type="button" className="ref ref-v" aria-haspopup="dialog" onClick={() => open({ k: 'verse', id: b.v })}><Txt>{b.v}</Txt></button>
          <span>תרגום אורי רובין, עמ׳ {b.page}</span>
        </figcaption>
      </figure>
    )
    case 'more': return (
      <details className="more" data-a>
        <summary><Txt>{b.title}</Txt></summary>
        <div>{b.body.map((t, i) => <p key={i}><Rich>{t}</Rich></p>)}</div>
      </details>
    )
    case 'compare': return (
      <section className="compare" data-a>
        <h2 className="block-h">{b.title}</h2>
        {b.intro && <p><Rich>{b.intro}</Rich></p>}
        <div className="sides">
          {b.sides.map((s) => <div key={s.title}><h3><Txt>{s.title}</Txt></h3><ul>{s.points.map((p, i) => <li key={i}><Rich>{p}</Rich></li>)}</ul></div>)}
        </div>
        {b.outro && <p><Rich>{b.outro}</Rich></p>}
      </section>
    )
    case 'case': return (
      <section className={`case case-${b.status}`} data-a>
        <p className="case-status">{b.status === 'documented' ? 'מקרה מתועד' : 'דוגמה מומצאת, לתרגול'}</p>
        <h2 className="block-h">{b.title}</h2>
        {b.body.map((t, i) => <p key={i}><Rich>{t}</Rich></p>)}
      </section>
    )
    case 'timeline': return (
      <section className="timeline" data-a>
        <h2 className="block-h">{b.title}</h2>
        <ol>{b.items.map((it, i) => <li key={i}><b><Txt>{it.when}</Txt></b><span><Rich>{it.what}</Rich></span></li>)}</ol>
        {b.note && <p className="small"><Rich>{b.note}</Rich></p>}
      </section>
    )
  }
}

export const Blocks = ({ items }: { items: Block[] }) => <>{items.map((b, i) => <BlockView key={i} b={b} />)}</>
