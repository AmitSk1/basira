import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

export type PanelItem =
  | { k: 'term' | 'note' | 'verse' | 'source' | 'word'; id: string }
  | { k: 'display' }
  | { k: 'toc' }

interface PanelApi { stack: PanelItem[]; open: (i: PanelItem) => void; back: () => void; close: () => void }
const Ctx = createContext<PanelApi | null>(null)
export const usePanel = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('PanelProvider is missing')
  return c
}

const same = (a?: PanelItem, b?: PanelItem) => JSON.stringify(a) === JSON.stringify(b)

export function PanelProvider({ children, pageKey }: { children: ReactNode; pageKey: string }) {
  const [stack, setStack] = useState<PanelItem[]>([])
  const opener = useRef<HTMLElement | null>(null)

  const open = useCallback((item: PanelItem) => {
    const el = document.activeElement as HTMLElement | null
    const inside = !!el?.closest('.panel')
    if (!inside) opener.current = el
    // פתיחה מתוך החלונית נערמת, כדי שאפשר יהיה לחזור. פתיחה מן העמוד מתחילה מחדש.
    setStack((s) => (inside ? (same(s.at(-1), item) ? s : [...s, item]) : [item]))
  }, [])
  const back = useCallback(() => setStack((s) => s.slice(0, -1)), [])
  const close = useCallback(() => {
    setStack([])
    const el = opener.current
    opener.current = null
    if (el?.isConnected) requestAnimationFrame(() => el.focus({ preventScroll: true }))
  }, [])

  useEffect(() => { setStack([]); opener.current = null }, [pageKey])

  const api = useMemo(() => ({ stack, open, back, close }), [stack, open, back, close])
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}
