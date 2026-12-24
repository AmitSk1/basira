import { useEffect, useRef, type ReactNode } from 'react'
import { parseVerse, surahByNum, unitOfVerse, wordById } from '../content'
import { noteById } from '../content/notes'
import { sourceById } from '../content/sources'
import { termById } from '../content/terms'
import type { VerseId } from '../content/types'
import { go, hrefOf } from '../route'
import { update, useStore, type Theme, type TranslitMode } from '../store'
import { Arabic, SaveWord, Translit } from './Blocks'
import { Back, Close } from './icons'
import { usePanel, type PanelItem } from './panel'
import { Rich, Txt } from './Rich'
import { Toc } from './Toc'

function TermView({ id }: { id: string }) {
  const t = termById.get(id)!
  return <>{t.ar && <p className="panel-ar" lang="ar" dir="rtl">{t.ar}</p>}<p><Txt>{t.body}</Txt></p></>
}

function VerseLink({ id, children }: { id: VerseId; children: ReactNode }) {
  const at = unitOfVerse(id)
  return at ? <button type="button" className="btn btn-quiet" onClick={() => go(hrefOf(at.surah.num, { k: 'unit', i: at.index }))}>{children}</button> : null
}

function NoteView({ id }: { id: string }) {
  const n = noteById.get(id)!
  const { open } = usePanel()
  return <>
    <p className="kicker">הערת אורי רובין, בסיכום שלנו</p>
    <p><Rich>{n.body}</Rich></p>
    {n.limit && <div className="limit"><h3>מה אין להסיק</h3><p><Rich>{n.limit}</Rich></p></div>}
    <p className="small">סורה {parseVerse(n.id).s}, פסוק {parseVerse(n.id).v}. מהדורת 2005, עמ׳ <Txt>{n.page}</Txt> (עמוד <Txt>{n.pdf}</Txt> בקובץ).</p>
    <button type="button" className="btn btn-quiet" onClick={() => open({ k: 'verse', id: n.id })}>לפסוק עצמו</button>
  </>
}

function VerseView({ id }: { id: VerseId }) {
  const { s, v } = parseVerse(id)
  const surah = surahByNum.get(s)!
  const { open } = usePanel()
  const tr = surah.verseTr?.[v]
  return <>
    <Arabic id={id} />
    {tr && <p className="verse-tr"><Translit>{tr}</Translit></p>}
    <p className="kicker">במילים שלנו</p>
    <p><Txt>{surah.gloss[v]!}</Txt></p>
    <div className="actions">
      {noteById.has(id) && <button type="button" className="btn btn-quiet" onClick={() => open({ k: 'note', id })}>הערת רובין</button>}
      <VerseLink id={id}>ליחידה שבה הוא נלמד</VerseLink>
    </div>
  </>
}

function SourceView({ id }: { id: string }) {
  const s = sourceById.get(id)!
  return <>
    <p className="kicker">{s.publisher}{s.date && <>, <bdi dir="ltr">{s.date}</bdi></>}</p>
    <p className="source-title" lang={/[א-ת]/.test(s.title) ? 'he' : 'en'} dir="auto">{s.title}</p>
    <p><Txt>{s.about}</Txt></p>
    {!s.checked && <p className="limit">העמוד הזה לא נבדק.</p>}
    <a className="btn btn-quiet" href={s.url} target="_blank" rel="noreferrer">פתיחת המקור באתר</a>
  </>
}

function WordView({ id }: { id: string }) {
  const { word: w, surah, unit } = wordById.get(id)!
  return <>
    <div className="word-hero"><p className="panel-ar" lang="ar" dir="rtl">{w.ar}</p><SaveWord word={w} /></div>
    <p className="word-hero-tr"><Translit>{w.tr}</Translit></p>
    <dl>
      <dt>בהקשר</dt><dd>{w.he}</dd>
      <dt>צורת מילון</dt><dd><span className="inline-ar" lang="ar" dir="rtl">{w.lemma}</span> <Translit>{w.lemmaTr}</Translit><br />{w.lemmaHe}</dd>
      <dt>שורש</dt><dd>{w.root}</dd>
      <dt>איזו ערבית</dt><dd>{w.register}</dd>
    </dl>
    {w.example && <div className="example"><h3>דוגמה</h3>
      <p className="inline-ar" lang="ar" dir="rtl">{w.example.ar}</p>
      <p><Translit>{w.example.tr}</Translit></p><p>{w.example.he}</p>{w.example.note && <p className="small">{w.example.note}</p>}
    </div>}
    <p className="small">מתוך סורה {surah.num}, <Txt>{unit.from === unit.to ? `פסוק ${unit.from}` : `פסוקים ${unit.from}–${unit.to}`}</Txt></p>
  </>
}

function Choice<T extends string | number>({ legend, value, options, onChange, help }: { legend: string; value: T; options: [T, string][]; onChange: (v: T) => void; help?: string }) {
  return <fieldset className="choice"><legend>{legend}</legend>
    <div className="segments">{options.map(([v, label]) => <label key={v}><input type="radio" name={legend} checked={v === value} onChange={() => onChange(v)} /><span>{label}</span></label>)}</div>
    {help && <p className="small">{help}</p>}
  </fieldset>
}

function DisplayView() {
  const s = useStore((x) => x)
  return <>
    <Choice<TranslitMode> legend="תעתיק ההגייה" value={s.translit} onChange={(translit) => update({ translit })} options={[['show', 'מוצג'], ['tap', 'בלחיצה'], ['hide', 'מוסתר']]} help="״בלחיצה״ טוב לתרגול: מנסים לקרוא לבד ואז בודקים." />
    <Choice legend="הפסוקים בערבית" value={s.arabic ? 'on' : 'off'} onChange={(v) => update({ arabic: v === 'on' })} options={[['on', 'מוצגים'], ['off', 'מוסתרים']]} />
    <Choice legend="גודל הטקסט" value={s.size} onChange={(size) => update({ size: size as 19 | 20 | 21 })} options={[[19, 'רגיל'], [20, 'גדול'], [21, 'גדול יותר']]} />
    <Choice<Theme> legend="רקע" value={s.theme} onChange={(theme) => update({ theme })} options={[['auto', 'אוטומטי'], ['light', 'בהיר'], ['dark', 'כהה']]} />
  </>
}

function titleOf(i: PanelItem): string {
  switch (i.k) {
    case 'term': return termById.get(i.id)!.name
    case 'note': return noteById.get(i.id)!.title
    case 'verse': return `סורה ${i.id.split(':')[0]}, פסוק ${i.id.split(':')[1]}`
    case 'source': return 'מקור חיצוני'
    case 'word': return wordById.get(i.id)!.word.he
    case 'display': return 'תצוגה'
    case 'toc': return 'תוכן הסורה'
  }
}

export function PanelView() {
  const { stack, back, close } = usePanel()
  const item = stack.at(-1)
  const ref = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const key = item ? JSON.stringify(item) : ''

  useEffect(() => {
    if (!key) return
    ref.current?.querySelector('.panel-body')?.scrollTo(0, 0)
    title.current?.focus({ preventScroll: true })
  }, [key])

  const isOpen = !!item
  useEffect(() => {
    if (!isOpen) return
    // במסך צר החלונית מכסה את העמוד, ולכן מה שמאחוריה אינו זמין למקלדת
    const narrow = matchMedia('(max-width: 1099px)')
    const page = document.getElementById('page')
    const sync = () => { page?.toggleAttribute('inert', narrow.matches); document.documentElement.classList.toggle('sheet-open', narrow.matches) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    sync()
    narrow.addEventListener('change', sync)
    window.addEventListener('keydown', onKey)
    return () => {
      page?.removeAttribute('inert')
      document.documentElement.classList.remove('sheet-open')
      narrow.removeEventListener('change', sync)
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close])

  if (!item) return null
  return <>
    <div className="scrim" onClick={close} />
    <div className="panel" role="dialog" aria-labelledby="panel-title" ref={ref}>
      <div className="panel-head">
        {stack.length > 1 && <button type="button" className="icon-btn" aria-label="חזרה להערה הקודמת" onClick={back}><Back /></button>}
        <h2 id="panel-title" tabIndex={-1} ref={title}><Txt>{titleOf(item)}</Txt></h2>
        <button type="button" className="icon-btn" aria-label="סגירה" onClick={close}><Close /></button>
      </div>
      <div className="panel-body" key={key}>
        {item.k === 'term' && <TermView id={item.id} />}
        {item.k === 'note' && <NoteView id={item.id} />}
        {item.k === 'verse' && <VerseView id={item.id as VerseId} />}
        {item.k === 'source' && <SourceView id={item.id} />}
        {item.k === 'word' && <WordView id={item.id} />}
        {item.k === 'display' && <DisplayView />}
        {item.k === 'toc' && <Toc />}
      </div>
    </div>
  </>
}
