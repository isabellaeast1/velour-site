import { useCallback, useEffect, useState } from 'react'
import './App.css'
import { About } from './components/About'
import { Demise } from './components/Demise'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Series } from './components/Series'
import { Shop } from './components/Shop'

function readRoute(): 'home' | 'demise' {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/demise' || path === '/portal') return 'demise'
  if (window.location.hash === '#portal' || window.location.hash === '#demise') {
    return 'demise'
  }
  return 'home'
}

function navigate(to: string) {
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export default function App() {
  const [route, setRoute] = useState<'home' | 'demise'>(() => readRoute())

  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  useEffect(() => {
    if (
      window.location.hash === '#portal' ||
      window.location.hash === '#demise' ||
      window.location.pathname.replace(/\/+$/, '') === '/portal'
    ) {
      window.history.replaceState({}, '', '/demise')
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
  }, [])

  useEffect(() => {
    if (route !== 'home') {
      window.scrollTo(0, 0)
      return
    }
    const hash = window.location.hash.replace(/^#/, '')
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    })
  }, [route])

  const goDemise = useCallback(() => {
    navigate('/demise')
    setRoute('demise')
  }, [])

  const goHome = useCallback((hash?: string) => {
    navigate(hash ? `/#${hash}` : '/')
    setRoute('home')
  }, [])

  if (route === 'demise') {
    return <Demise onNavigateHome={goHome} />
  }

  return (
    <div className="site">
      <Nav onEnterDemise={goDemise} />
      <main>
        <Hero />
        <Series onEnterDemise={goDemise} />
        <Shop />
        <About />
      </main>
      <Footer />
    </div>
  )
}
