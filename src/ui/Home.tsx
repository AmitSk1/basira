import { useEffect } from 'react'
import { surahs } from '../content'
import type { Surah } from '../content/types'
import { go, hrefOf, pagesOf, parseRoute } from '../route'
import { canSave, useStore, type State } from '../store'
import { Cover } from './Cover'
import { pageTitle } from './Toc'

export function progressOf(s: Surah, st: Pick<State, 'done' | 'exams'>) {
  const pages = pagesOf(s)
  const done = pages.filter((p) => (p.k === 'exam' ? st.exams[s.num]?.best != null : st.done[hrefOf(s.num, p)])).length
  return { done, total: pages.length, complete: done === pages.length, pct: Math.round((done / pages.length) * 100) }
}

export function Home() {
  const done = useStore((s) => s.done)
  const exams = useStore((s) => s.exams)
  const last = useStore((s) => s.last)
  const route = last ? parseRoute(last) : null
  const current = route?.k === 'read' ? route : null
  const complete = surahs.filter((s) => progressOf(s, { done, exams }).complete).length
  const hero = current?.surah ?? surahs[0]!

  useEffect(() => { document.title = 'בסירה'; window.scrollTo(0, 0) }, [])

  return (
    <main className="home">
      <section className={`hero hero-${hero.num}`}>
        <Cover surah={hero} />
        <div className="hero-text">
          <h1>{current ? hero.name : 'הקוראן, מן ההתחלה'}</h1>
          <p className="hero-sub">{current ? `״${hero.meaning}״. ${hero.question}` : 'סורות שלמות בעברית פשוטה: הסיפורים, הערות אורי רובין, מילים בערבית והקשר למזרח התיכון. לא צריך לדעת דבר מראש.'}</p>
          {current
            ? <button type="button" className="btn btn-light" onClick={() => go(last!, { resume: true })}>המשך קריאה: {pageTitle(current.surah, current.page)}</button>
            : <button type="button" className="btn btn-light" onClick={() => go(hrefOf(hero.num, { k: 'intro' }))}>להתחיל בסורת הפתיחה</button>}
        </div>
      </section>
      <section className="shelf" aria-labelledby="shelf-h">
        <header><h2 id="shelf-h">הסורות</h2><p>{complete === 0 ? 'מוצגות בסדר הלימוד המומלץ. אפשר להתחיל מכל אחת.' : `הושלמו ${complete} מתוך ${surahs.length}`}</p></header>
        <ol>
          {surahs.map((s) => {
            const p = progressOf(s, { done, exams })
            return <li key={s.num}><a href={`#${hrefOf(s.num, { k: 'intro' })}`} onClick={(e) => { e.preventDefault(); go(hrefOf(s.num, { k: 'intro' })) }}>
              <Cover surah={s} />
              <span className="book">
                <strong>{s.name}</strong>
                <span className="book-meaning">סורה {s.num}, ״{s.meaning}״{s.alias && ` או ״${s.alias}״`}</span>
                <span>{s.blurb}</span>
                <span className="small">{s.verses} פסוקים, {s.units.length} יחידות, כ־{s.minutes} דקות</span>
                {p.done > 0 && <span className="meter" role="img" aria-label={`הושלמו ${p.done} מתוך ${p.total} פרקים`}><i style={{ inlineSize: `${p.pct}%` }} /></span>}
              </span>
            </a></li>
          })}
        </ol>
      </section>
      {!canSave && <p className="limit home-note">הדפדפן חוסם שמירה מקומית, ולכן ההתקדמות תישמר רק עד סגירת הדף.</p>}
      <footer className="home-foot"><a href="#about">על הקורס, המקורות והתעתיק</a></footer>
    </main>
  )
}
