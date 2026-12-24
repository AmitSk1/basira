import type { ReactNode } from 'react'

const I = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
export const Close = () => <I><path d="M6 6l12 12M18 6L6 18" /></I>
/** בעברית ״חזרה״ פונה ימינה ו״הלאה״ שמאלה */
export const Back = () => <I><path d="M9 5l7 7-7 7" /></I>
export const Next = () => <I><path d="M15 5l-7 7 7 7" /></I>
export const List = () => <I><path d="M20 6H9M20 12H9M20 18H9M4.5 6h.01M4.5 12h.01M4.5 18h.01" /></I>
export const Person = () => <I><circle cx="12" cy="8" r="3.6" /><path d="M5 20c.8-3.6 3.5-5.4 7-5.4s6.2 1.8 7 5.4" /></I>
export const Check = () => <I><path d="M5 12.5l4.5 4.5L19 7.5" /></I>
export const Plus = () => <I><path d="M12 6v12M6 12h12" /></I>
export const Bookmark = ({ on }: { on: boolean }) => <I><path d="M7 4.5h10v15l-5-3.8-5 3.8z" fill={on ? 'currentColor' : 'none'} /></I>
