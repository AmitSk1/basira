import { useEffect, useState } from 'react'
import { questionById, wordById } from '../content'
import { go } from '../route'
import { useStore } from '../store'
import { SaveWord, Translit } from './Blocks'
import { usePanel } from './panel'
import { MistakeReview } from './Quiz'
import { Txt } from './Rich'

export function Me() {
  const [tab, setTab] = useState<'words' | 'mistakes'>('words')
  const words = useStore((s) => s.words)
  const mistakes = useStore((s) => s.mistakes)
  const [cover, setCover] = useState(false)
  const [shown, setShown] = useState<string[]>([])
  const [active, setActive] = useState<string>()
  const { open } = usePanel()
  useEffect(() => { document.title = 'האזור האישי | בסירה'; window.scrollTo(0, 0) }, [])

  // מילה או שאלה שהוסרה מן התוכן בגרסה חדשה פשוט אינה מוצגת
  const wordItems = words.flatMap((id) => wordById.get(id) ?? [])
  const items = mistakes.flatMap((id) => questionById.get(id) ?? [])
  const current = active ? questionById.get(active) : undefined

  return (
    <main className="narrow">
      <h1 tabIndex={-1}>האזור האישי</h1>
      <div className="segments big" role="group" aria-label="מה להציג">
        <button type="button" aria-pressed={tab === 'words'} onClick={() => setTab('words')}>מילים ({wordItems.length})</button>
        <button type="button" aria-pressed={tab === 'mistakes'} onClick={() => setTab('mistakes')}>טעויות ({items.length})</button>
      </div>
      {tab === 'words' && (wordItems.length === 0
        ? <div className="empty"><h2>עוד לא נשמרו מילים</h2><p>בסוף כל יחידה יש כרטיסי מילים. לחיצה על הסימנייה שומרת מילה כאן.</p><button type="button" className="btn" onClick={() => go('s49-2')}>למילים של ״בררו את הדבר״</button></div>
        : <>
          <button type="button" className="btn btn-quiet" aria-pressed={cover} onClick={() => { setCover(!cover); setShown([]) }}>{cover ? 'הצגת כל הפירושים' : 'חזרה: הסתרת הפירושים'}</button>
          <ul className="saved">
            {wordItems.map(({ word: w, surah }) => {
              const hidden = cover && !shown.includes(w.id)
              return <li key={w.id}>
                <button type="button" className="word-ar" lang="ar" dir="rtl" aria-haspopup="dialog" onClick={() => open({ k: 'word', id: w.id })}>{w.ar}</button>
                <div><Translit>{w.tr}</Translit>{hidden ? <button type="button" className="reveal" onClick={() => setShown([...shown, w.id])}>מה הפירוש?</button> : <span className="saved-he">{w.he}</span>}<small>סורה {surah.num}</small></div>
                <SaveWord word={w} />
              </li>
            })}
          </ul>
        </>)}
      {tab === 'mistakes' && (current
        ? <><button type="button" className="btn btn-quiet" onClick={() => setActive(undefined)}>לרשימת הטעויות</button><MistakeReview key={active} question={current.question} onDone={() => setActive(undefined)} /></>
        : items.length === 0
          ? <div className="empty"><h2>אין טעויות לחזרה</h2><p>שאלה שתענה עליה לא נכון, בתרגול או במבחן, תחכה כאן עד שתפתור אותה.</p></div>
          : <ul className="mistakes">{items.map(({ question: q, surah }) => <li key={q.id}><button type="button" onClick={() => setActive(q.id)}><span><Txt>{q.q}</Txt></span><small>סורה {surah.num}, {q.skill}</small></button></li>)}</ul>)}
    </main>
  )
}
