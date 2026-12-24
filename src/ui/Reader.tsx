import { useEffect, useLayoutEffect, useRef } from 'react'
import type { Surah } from '../content/types'
import { surahs } from '../content'
import { go, hrefOf, pagesOf, pageSlug, takeResume, type Page } from '../route'
import { getState, update } from '../store'
import { Blocks, VerseText, WordCard } from './Blocks'
import { Cover } from './Cover'
import { Next } from './icons'
import { Exam, Practice } from './Quiz'
import { Rich, Txt } from './Rich'
import { pageTitle, rangeOf, Toc } from './Toc'

const TOP = 84

/** שומר את הפסקה שבראש המסך, ומחזיר אליה אחרי רענון או ״המשך קריאה״ */
function useReadingPosition(id: string) {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const anchors = () => [...(root.current?.querySelectorAll<HTMLElement>('[data-a]') ?? [])]
    const saved = takeResume() ? getState().pos[id] : undefined
    let restoring = true
    const restore = () => {
      const el = saved && anchors()[saved[0]]
      window.scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - TOP + saved[1] : 0, behavior: 'instant' })
    }
    restore()
    update({ last: id })
    // הגופנים משנים את גובה השורות, ולכן מיישרים שוב אחרי שנטענו
    let alive = true
    void document.fonts.ready.then(() => { if (alive && restoring) { restore(); restoring = false } })

    let timer = 0
    const save = () => {
      timer = 0
      const list = anchors()
      const i = list.findIndex((el) => el.getBoundingClientRect().bottom > TOP)
      if (i < 0) return
      const offset = Math.round(TOP - list[i]!.getBoundingClientRect().top)
      update((s) => ({ pos: { ...s.pos, [id]: scrollY < 10 ? [0, -9999] : [i, offset] } }))
    }
    const onScroll = () => { if (!restoring && !timer) timer = window.setTimeout(save, 250) }
    const stop = () => { restoring = false }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', stop, { passive: true, once: true })
    window.addEventListener('touchmove', stop, { passive: true, once: true })
    return () => {
      alive = false
      if (timer) clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchmove', stop)
    }
  }, [id])
  return root
}

function Intro({ s }: { s: Surah }) {
  return <>
    <header className="opening">
      <Cover surah={s} />
      <div>
        <p className="opening-num">סורה {s.num}, {s.verses} פסוקים</p>
        <h1 tabIndex={-1}>{s.name}</h1>
        <p className="opening-meaning">{s.tr}, ״{s.meaning}״{s.alias && ` (גם: ״${s.alias}״)`}</p>
        <p className="question-lead">{s.question}</p>
      </div>
    </header>
    <Blocks items={s.intro} />
  </>
}

function UnitPage({ s, i }: { s: Surah; i: number }) {
  const u = s.units[i]!
  const verses = Array.from({ length: u.to - u.from + 1 }, (_, k) => u.from + k)
  return <>
    <header className="unit-head">
      <p><Txt>{u.from === u.to ? `סורה ${s.num}, פסוק ${u.from}` : `סורה ${s.num}, פסוקים ${rangeOf(u)}`}</Txt></p>
      <h1 tabIndex={-1}>{u.title}</h1>
      <p className="lead"><Rich>{u.lead}</Rich></p>
    </header>
    <section aria-label="הפסוקים" className="verses">
      {verses.map((v) => <VerseText key={v} surah={s} v={v} />)}
      <p className="small">הערבית: נוסח עות׳מאני. העברית כאן היא הסבר שלנו, ולא תרגום מילולי.</p>
    </section>
    <Blocks items={u.blocks} />
    <section className="adds" data-a><h2>מה זה מוסיף להבנת הסורה</h2><p><Rich>{u.adds}</Rich></p></section>
    <section aria-labelledby="words-h" data-a><h2 id="words-h">מילים מן היחידה</h2>
      <ul className="words">{u.words.map((w) => <WordCard key={w.id} word={w} />)}</ul></section>
    <section aria-labelledby="practice-h"><h2 id="practice-h">תרגול</h2>{u.practice.map((q) => <Practice key={q.id} question={q} />)}</section>
  </>
}

function AnalystPage({ s }: { s: Surah }) {
  const a = s.analyst
  const parts: [string, string[]][] = [
    ['מה נאמר', a.said], ['מה מקור המידע', a.origin], ['מהי מסורת פרשנית', a.tradition], ['מה ידוע על השימוש היום', a.today],
  ]
  return <>
    <header className="unit-head"><p>סורה {s.num}</p><h1 tabIndex={-1}>בעיני החוקר</h1><p className="lead"><Rich>{a.subject}</Rich></p></header>
    {parts.map(([t, items]) => <section key={t} className="analyst-part" data-a><h2>{t}</h2><ul>{items.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ul></section>)}
    <section className="compare" data-a><h2>שתי השערות אפשריות</h2>
      <div className="sides">{a.hypotheses.map((h) => <div key={h.title}><h3>{h.title}</h3><p><Rich>{h.body}</Rich></p></div>)}</div></section>
    <section className="analyst-part missing" data-a><h2>איזו ראיה חסרה</h2><ul>{a.missing.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ul></section>
  </>
}

function EndingPage({ s }: { s: Surah }) {
  const e = s.ending
  const parts: [string, string[]][] = [['מה התרחש או נטען', e.happened], ['מה ההשלכות', e.implications], ['היכן פוגשים זאת, בקצרה', e.today]]
  return <>
    <header className="unit-head"><p>סורה {s.num}, {s.name}</p><h1 tabIndex={-1}>סיכום הסורה</h1><p className="lead">הסורה כולה, מן הפסוק הראשון עד האחרון, ומה היא אומרת היום.</p></header>
    <section className="story" data-a><h2>מההתחלה ועד הסוף</h2></section>
    {e.story.map((c) => <section key={c.from} className="story-part" data-a>
      <h3><Txt>{c.title}</Txt> <small><Txt>{`פסוקים ${rangeOf(c)}`}</Txt></small></h3>{c.body.map((x, i) => <p key={i}><Rich>{x}</Rich></p>)}</section>)}
    <section className="story" data-a><h2>הקשר למזרח התיכון היום</h2></section>
    {e.now.map((c) => <section key={c.title} className="story-part story-now" data-a><h3><Txt>{c.title}</Txt></h3>{c.body.map((x, i) => <p key={i}><Rich>{x}</Rich></p>)}</section>)}
    {parts.map(([t, items]) => <section key={t} className="analyst-part" data-a><h2>{t}</h2><ul>{items.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ul></section>)}
    <section data-a><h2>ציטוטים שכדאי לזכור</h2></section>
    {e.quotes.map((q) => <div key={q.t}><Blocks items={[{ k: 'quote', v: q.v, t: q.t, page: q.page }]} /><p className="quote-why">{q.why}</p></div>)}
  </>
}

export function Reader({ surah, page }: { surah: Surah; page: Page }) {
  const id = hrefOf(surah.num, page)
  const root = useReadingPosition(id)
  const pages = pagesOf(surah)
  const at = pages.findIndex((p) => pageSlug(p) === pageSlug(page))
  const next = pages[at + 1]
  const nextSurah = surahs[surahs.indexOf(surah) + 1]
  const first = useRef(true)

  useEffect(() => {
    document.title = `${pageTitle(surah, page)}, סורה ${surah.num} | בסירה`
    if (first.current) { first.current = false; return }
    root.current?.querySelector('h1')?.focus({ preventScroll: true })
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="reader">
      <nav className="side" aria-label="תוכן הסורה"><Toc /></nav>
      <main className="column" ref={root} key={id}>
        {page.k === 'intro' && <Intro s={surah} />}
        {page.k === 'unit' && <UnitPage s={surah} i={page.i} />}
        {page.k === 'analyst' && <AnalystPage s={surah} />}
        {page.k === 'ending' && <EndingPage s={surah} />}
        {page.k === 'exam' && <>
          <header className="unit-head"><p>סורה {surah.num}, {surah.name}</p><h1 tabIndex={-1}>מבחן</h1></header>
          <Exam surah={surah} />
        </>}
        <footer className="page-nav">
          {next
            ? <button type="button" className="next-page" onClick={() => { update((s) => ({ done: { ...s.done, [id]: true } })); go(hrefOf(surah.num, next)) }}>
                <span><small>סיימתי. הלאה:</small>{pageTitle(surah, next)}</span><Next /></button>
            : nextSurah && <button type="button" className="next-page" onClick={() => go(hrefOf(nextSurah.num, { k: 'intro' }))}>
                <span><small>הסורה הבאה במסלול</small>{nextSurah.name}, {nextSurah.meaning}</span><Next /></button>}
        </footer>
      </main>
    </div>
  )
}
