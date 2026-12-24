import { Fragment, type ReactNode } from 'react'
import { usePanel, type PanelItem } from './panel'

export type RefKind = 't' | 'n' | 'v' | 's'
export type Token = { k: 'text'; t: string } | { k: 'bold'; t: string } | { k: 'ref'; kind: RefKind; id: string; t: string }

export function tokenize(src: string): Token[] {
  const out: Token[] = []
  const re = /\*\*(.+?)\*\*|\[\[([tnvs]):([^|\]]+)\|([^\]]+)\]\]/g
  let at = 0
  for (const m of src.matchAll(re)) {
    if (m.index > at) out.push({ k: 'text', t: src.slice(at, m.index) })
    out.push(m[1] !== undefined ? { k: 'bold', t: m[1] } : { k: 'ref', kind: m[2] as RefKind, id: m[3]!, t: m[4]! })
    at = m.index + m[0].length
  }
  if (at < src.length) out.push({ k: 'text', t: src.slice(at) })
  return out
}

/** מבודד טווחי מספרים (1–5, 49:6) כדי שלא יתהפכו בתוך עברית */
export function Txt({ children }: { children: string }) {
  const parts = children.split(/(\d+(?::\d+)?(?:[–-]\d+(?::\d+)?)+|\d+:\d+)/)
  return <>{parts.map((p, i): ReactNode => (i % 2 ? <bdi dir="ltr" key={i}>{p}</bdi> : <Fragment key={i}>{p}</Fragment>))}</>
}

const itemOf = (kind: RefKind, id: string): PanelItem =>
  kind === 't' ? { k: 'term', id } : kind === 'n' ? { k: 'note', id } : kind === 'v' ? { k: 'verse', id } : { k: 'source', id }

export function Rich({ children }: { children: string }) {
  const { open } = usePanel()
  return <>{tokenize(children).map((tok, i) => {
    if (tok.k === 'text') return <Txt key={i}>{tok.t}</Txt>
    if (tok.k !== 'ref') return <strong key={i}><Txt>{tok.t}</Txt></strong>
    // span ולא button: כפתור הוא גוש אחד שאינו נשבר בין שורות, ומפריד סוגריים מן המילה
    const show = () => open(itemOf(tok.kind, tok.id))
    return <span key={i} role="button" tabIndex={0} className={`ref ref-${tok.kind}`} aria-haspopup="dialog" onClick={show}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show() } }}><Txt>{tok.t}</Txt></span>
  })}</>
}
