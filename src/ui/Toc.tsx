import type { Surah } from '../content/types'
import { hrefOf, pageSlug, pagesOf, parseRoute, useHash, type Page } from '../route'
import { useStore } from '../store'
import { Check } from './icons'
import { Txt } from './Rich'
import { go } from '../route'

export function pageTitle(s: Surah, p: Page): string {
  if (p.k === 'unit') return s.units[p.i]!.title
  return { intro: 'פתיחה', analyst: 'בעיני החוקר', ending: 'סיכום הסורה', exam: 'מבחן' }[p.k]
}
export const rangeOf = (u: { from: number; to: number }) => (u.from === u.to ? `${u.from}` : `${u.from}–${u.to}`)

export function Toc() {
  const route = parseRoute(useHash())
  const done = useStore((s) => s.done)
  const exams = useStore((s) => s.exams)
  if (route.k !== 'read') return null
  const { surah, page } = route
  return (
    <ol className="toc">
      {pagesOf(surah).map((p) => {
        const id = hrefOf(surah.num, p)
        const now = pageSlug(p) === pageSlug(page)
        const isDone = p.k === 'exam' ? exams[surah.num]?.best != null : done[id]
        return <li key={id}><a href={`#${id}`} aria-current={now ? 'page' : undefined} onClick={(e) => { e.preventDefault(); go(id) }}>
          <span>{pageTitle(surah, p)}</span>
          {p.k === 'unit' && <small><Txt>{rangeOf(surah.units[p.i]!)}</Txt></small>}
          {isDone && <span className="toc-done"><Check /><span className="sr">הושלם</span></span>}
        </a></li>
      })}
    </ol>
  )
}
