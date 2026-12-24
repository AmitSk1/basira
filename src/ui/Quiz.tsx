import { useEffect, useId, useRef, useState } from 'react'
import type { Question, Ref, Surah } from '../content/types'
import { noteById } from '../content/notes'
import { sourceById } from '../content/sources'
import { stableOrder } from '../shuffle'
import { answerExam, answerPractice, emptyExam, finishExam, fixMistake, moveExam, restartExam, useStore } from '../store'
import { Check, Close, Next } from './icons'
import { usePanel } from './panel'
import { Rich, Txt } from './Rich'
import { go } from '../route'

const LETTERS = ['א', 'ב', 'ג', 'ד']

function RefButton({ r }: { r: Ref }) {
  const { open } = usePanel()
  const label = r.k === 'verse' ? `פסוק ${r.id}`
    : r.k === 'note' ? `הערת רובין ל־${r.id}, עמ׳ ${noteById.get(r.id)?.page ?? ''}`
    : sourceById.get(r.id)?.publisher ?? ''
  return <button type="button" className="chip" aria-haspopup="dialog" onClick={() => open(r.k === 'verse' ? { k: 'verse', id: r.id } : r.k === 'note' ? { k: 'note', id: r.id } : { k: 'source', id: r.id })}><Txt>{label}</Txt></button>
}

interface Props { question: Question; picked: string | undefined; onAnswer: (pick: string, ok: boolean) => void; autoFocus?: boolean; level?: 2 | 3 }

/** שאלה אחת. אחרי אישור מוצג הסבר לכל ארבע האפשרויות. */
export function QuestionView({ question: q, picked, onAnswer, autoFocus, level = 3 }: Props) {
  const [draft, setDraft] = useState<string>()
  const result = useRef<HTMLParagraphElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const justAnswered = useRef(false)
  const H = level === 2 ? 'h2' : 'h3'
  const name = useId()
  const options = stableOrder(q.id, q.options)
  const ok = picked === q.correct

  useEffect(() => { if (autoFocus) title.current?.focus({ preventScroll: true }) }, [autoFocus, q.id])
  useEffect(() => {
    if (picked && justAnswered.current) { justAnswered.current = false; result.current?.focus() }
  }, [picked])

  return (
    <form className="question" data-a onSubmit={(e) => {
      e.preventDefault()
      if (!draft || picked) return
      justAnswered.current = true
      onAnswer(draft, draft === q.correct)
    }}>
      <p className="skill">{q.skill}</p>
      <H className="q-title" id={`${name}-q`} ref={title} tabIndex={-1}><Txt>{q.q}</Txt></H>
      {picked && (
        <p className={`verdict ${ok ? 'good' : 'bad'}`} ref={result} tabIndex={-1} role="status">
          {ok ? <Check /> : <Close />}
          {ok ? 'נכון. הנה ההסבר לכל אפשרות.' : 'לא הפעם. התשובה הנכונה מסומנת, ולצד כל אפשרות יש הסבר.'}
        </p>
      )}
      <div role="radiogroup" aria-labelledby={`${name}-q`} className="options">
        {options.map((o, i) => {
          const right = o.id === q.correct
          const cls = picked ? (right ? 'right' : o.id === picked ? 'wrong' : 'other') : draft === o.id ? 'picked' : ''
          return (
            <div className={`option ${cls}`} key={o.id}>
              <label>
                <input type="radio" name={name} value={o.id} checked={(picked ?? draft) === o.id} disabled={!!picked} onChange={() => setDraft(o.id)} />
                <span className="letter" aria-hidden="true">{LETTERS[i]}</span>
                <span className="option-text"><Txt>{o.t}</Txt>
                  {picked && right && <em>התשובה הנכונה</em>}
                  {picked && !right && o.id === picked && <em>הבחירה שלך</em>}
                </span>
              </label>
              {picked && <p className="why"><Rich>{o.why}</Rich></p>}
            </div>
          )
        })}
      </div>
      {picked
        ? <div className="refs"><span>לעיון:</span>{q.refs.map((r) => <RefButton key={r.k + r.id} r={r} />)}</div>
        : <button className="btn" disabled={!draft}>בדיקת התשובה</button>}
    </form>
  )
}

export function Practice({ question }: { question: Question }) {
  const saved = useStore((s) => s.practice[question.id])
  const [retry, setRetry] = useState(false)
  return (
    <div className="practice">
      <QuestionView key={`${question.id}/${retry}`} question={question} picked={retry ? undefined : saved?.pick}
        onAnswer={(pick, ok) => { answerPractice(question.id, pick, ok); setRetry(false) }} />
      {saved && !saved.ok && !retry && <button type="button" className="btn btn-quiet" onClick={() => setRetry(true)}>ניסיון נוסף</button>}
    </div>
  )
}

/** חזרה על טעות: תשובה נכונה מסירה אותה מן הרשימה כשעוברים הלאה */
export function MistakeReview({ question, onDone }: { question: Question; onDone: () => void }) {
  const [pick, setPick] = useState<string>()
  return (
    <div className="practice">
      <QuestionView question={question} picked={pick} onAnswer={setPick} autoFocus level={2} />
      {pick && <button type="button" className="btn" onClick={() => { if (pick === question.correct) fixMistake(question.id); onDone() }}>
        {pick === question.correct ? 'הבנתי, להסיר מהטעויות' : 'להשאיר ברשימה ולהמשיך'}
      </button>}
    </div>
  )
}

export function Exam({ surah }: { surah: Surah }) {
  const exam = useStore((s) => s.exams[surah.num]) ?? emptyExam
  const total = surah.exam.length
  const at = Math.min(Math.max(exam.at, 0), total - 1)
  const q = surah.exam[at]!
  const score = surah.exam.filter((x) => exam.picks[x.id] === x.correct).length
  const answered = surah.exam.filter((x) => exam.picks[x.id]).length
  const [moved, setMoved] = useState(false)
  const summary = useRef<HTMLHeadingElement>(null)
  const move = (i: number) => { setMoved(true); moveExam(surah.num, i); window.scrollTo({ top: 0 }) }

  useEffect(() => { if (exam.done && moved) summary.current?.focus({ preventScroll: true }) }, [exam.done, moved])

  if (exam.done) {
    const wrong = surah.exam.filter((x) => exam.picks[x.id] !== x.correct)
    return (
      <div className="exam-done">
        <h2 ref={summary} tabIndex={-1}>{score === total ? 'כל התשובות נכונות' : `ענית נכון על ${score} מתוך ${total}`}</h2>
        <p>{wrong.length === 0 ? 'אפשר להמשיך לסורה הבאה, או לחזור אל הפסוקים שאהבת.' : 'כדאי לחזור על השאלות שלמטה. הן שמורות גם באזור האישי.'}
          {exam.attempts > 1 && ` הציון הטוב ביותר שלך: ${exam.best} מתוך ${total}.`}</p>
        <ol className="exam-list">
          {surah.exam.map((x, i) => {
            const good = exam.picks[x.id] === x.correct
            return <li key={x.id}><details>
              <summary><span className={good ? 'mark good' : 'mark bad'}>{good ? <Check /> : <Close />}<span className="sr">{good ? 'נכון' : 'טעות'}</span></span><span>{i + 1}. <Txt>{x.q}</Txt></span></summary>
              <QuestionView question={x} picked={exam.picks[x.id]} onAnswer={() => {}} />
            </details></li>
          })}
        </ol>
        <div className="actions">
          <button type="button" className="btn" onClick={() => { setMoved(true); restartExam(surah.num); window.scrollTo({ top: 0 }) }}>מבחן מחדש</button>
          <button type="button" className="btn btn-quiet" onClick={() => go('')}>לכל הסורות</button>
        </div>
      </div>
    )
  }

  const pick = exam.picks[q.id]
  return (
    <div className="exam">
      <div className="exam-bar" role="progressbar" aria-label="התקדמות במבחן" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answered}>
        {surah.exam.map((x, i) => <span key={x.id} className={`${exam.picks[x.id] ? (exam.picks[x.id] === x.correct ? 'good' : 'bad') : ''}${i === at ? ' now' : ''}`} />)}
      </div>
      <p className="small">שאלה {at + 1} מתוך {total}</p>
      <QuestionView key={q.id} question={q} picked={pick} autoFocus={moved} level={2} onAnswer={(p, ok) => answerExam(surah.num, q.id, p, ok)} />
      <div className="actions">
        {pick && (at < total - 1
          ? <button type="button" className="btn" onClick={() => move(at + 1)}>לשאלה הבאה <Next /></button>
          : <button type="button" className="btn" onClick={() => { setMoved(true); finishExam(surah.num, score); window.scrollTo({ top: 0 }) }}>לסיכום המבחן</button>)}
        {at > 0 && <button type="button" className="btn btn-quiet" onClick={() => move(at - 1)}>לשאלה הקודמת</button>}
      </div>
    </div>
  )
}
