import { useCallback, useEffect, useState } from 'react'
import './App.css'
import { About } from './components/About'
import { Atlas } from './components/Atlas'
import { Demise } from './components/Demise'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Series } from './components/Series'

type Route = 'home' | 'demise' | 'atlas' | 'elysia'

function readRoute(): Route {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/atlas/elysia' || path === '/demise/atlas/elysia') return 'elysia'
  if (path === '/atlas' || path === '/demise/atlas') return 'atlas'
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
  const [route, setRoute] = useState<Route>(() => readRoute())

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
    if (route === 'atlas') {
      // Realms view restores its own scroll via sessionStorage
      return
    }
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

  const goAtlas = useCallback(() => {
    navigate('/atlas')
    setRoute('atlas')
  }, [])

  const goElysia = useCallback(() => {
    navigate('/atlas/elysia')
    setRoute('elysia')
  }, [])

  if (route === 'atlas' || route === 'elysia') {
    return (
      <Atlas
        view={route === 'elysia' ? 'elysia' : 'realms'}
        onOpenElysia={goElysia}
        onReturnToAtlas={goAtlas}
        onBackToRiven={goDemise}
      />
    )
  }

  if (route === 'demise') {
    return <Demise onNavigateHome={goHome} onNavigateAtlas={goAtlas} />
  }

  return (
    <div className="site moonflower-ground">
      <Nav />
      <main>
        <Hero />
        <Series onEnterDemise={goDemise} />
        <About />
      </main>
      <Footer />
    </div>
  )
}
