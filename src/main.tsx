import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import { hrefOf, go, parseRoute, useHash } from './route'
import { useStore } from './store'
import { About } from './ui/About'
import { Home } from './ui/Home'
import { Back, List, Person } from './ui/icons'
import { Me } from './ui/Me'
import { PanelProvider, usePanel } from './ui/panel'
import { PanelView } from './ui/PanelView'
import { Reader } from './ui/Reader'

function TopBar() {
  const route = parseRoute(useHash())
  const { open, stack } = usePanel()
  const reading = route.k === 'read'
  return (
    <header className={`bar${route.k === 'home' ? ' bar-home' : ''}`}>
      {route.k === 'home'
        ? <span className="brand">בסירה</span>
        : <button type="button" className="bar-btn" onClick={() => go('')}><Back /><span>הסורות</span></button>}
      {reading && <span className="bar-title">{route.surah.name}</span>}
      <span className="bar-tools">
        {reading && <button type="button" className="icon-btn only-narrow" aria-label="תוכן הסורה" aria-haspopup="dialog" onClick={() => open({ k: 'toc' })}><List /></button>}
        <button type="button" className="icon-btn aa" aria-label="תצוגה: תעתיק, גודל טקסט ורקע" aria-haspopup="dialog" aria-expanded={stack.at(-1)?.k === 'display'} onClick={() => open({ k: 'display' })}></button>
        {route.k !== 'me' && <button type="button" className="icon-btn" aria-label="האזור האישי: מילים וטעויות" onClick={() => go('me')}><Person /></button>}
      </span>
    </header>
  )
}

function App() {
  const hash = useHash()
  const route = parseRoute(hash)
  const theme = useStore((s) => s.theme)
  const size = useStore((s) => s.size)
  const key = route.k === 'read' ? hrefOf(route.surah.num, route.page) : route.k

  useEffect(() => { document.documentElement.dataset.mode = theme }, [theme])
  useEffect(() => { document.documentElement.style.setProperty('--text', `${size / 16}rem`) }, [size])
  useEffect(() => { history.scrollRestoration = 'manual' }, [])

  return (
    <PanelProvider pageKey={key}>
      <div id="page">
        <TopBar />
        {route.k === 'home' && <Home />}
        {route.k === 'me' && <Me />}
        {route.k === 'about' && <About />}
        {route.k === 'read' && <Reader surah={route.surah} page={route.page} />}
      </div>
      <PanelView />
    </PanelProvider>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
