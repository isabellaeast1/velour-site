import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

type AtlasProps = {
  view: 'realms' | 'elysia'
  onOpenElysia: () => void
  onReturnToAtlas: () => void
  onBackToRiven?: () => void
}

export function Atlas({
  view,
  onOpenElysia,
  onReturnToAtlas,
  onBackToRiven,
}: AtlasProps) {
  const [zoom, setZoom] = useState(1)

  useEffect(() => {
    document.title =
      view === 'elysia'
        ? 'Palomar · Elysia · Atlas · Velour by Elena'
        : 'Atlas · The Realms of Demise · Velour by Elena'
    return () => {
      document.title = 'VELOUR — by Elena'
    }
  }, [view])

  useEffect(() => {
    if (view === 'realms') {
      const y = Number(sessionStorage.getItem('atlas-scroll') || 0)
      requestAnimationFrame(() => window.scrollTo(0, y))
    } else {
      sessionStorage.setItem('atlas-scroll', String(window.scrollY))
      window.scrollTo(0, 0)
      setZoom(1)
    }
  }, [view])

  if (view === 'elysia') {
    return (
      <div className="atlas-page atlas-page--elysia moonflower-ground">
        <header className="atlas-page__bar">
          <button
            type="button"
            className="hero__cta atlas-page__return"
            onClick={onReturnToAtlas}
          >
            <span className="hero__cta-dot" aria-hidden />
            Return to Atlas
          </button>
          <div className="atlas-page__zoom" role="group" aria-label="Map zoom">
            <button
              type="button"
              className="atlas-page__zoom-btn"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              aria-label="Zoom out"
              disabled={zoom <= 1}
            >
              −
            </button>
            <span className="atlas-page__zoom-label">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              className="atlas-page__zoom-btn"
              onClick={() => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
              aria-label="Zoom in"
              disabled={zoom >= 3}
            >
              +
            </button>
          </div>
        </header>

        <motion.div
          className="atlas-page__map-shell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="atlas-page__map-kicker">Elysia · The mortal realm</p>
          <h1 className="atlas-page__map-title">Palomar</h1>
          <div className="atlas-page__map-scroller">
            <img
              className="atlas-page__map"
              src="/images/palomar-map.png"
              alt="Full illustrated map of Palomar — Elysia, Earth. Labeled districts, colleges, bridges, coastline, and gulf."
              width={1199}
              height={1312}
              style={{ width: `${zoom * 100}%` }}
              draggable={false}
            />
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="atlas-page atlas-page--realms moonflower-ground">
      <div className="atlas-page__inner">
        {onBackToRiven ? (
          <button
            type="button"
            className="atlas-page__back"
            onClick={onBackToRiven}
          >
            ← The Riven
          </button>
        ) : null}

        <header className="atlas-page__header">
          <p className="eyebrow">04 · Atlas</p>
          <h1 className="atlas-page__title">The Realms of Demise</h1>
          <p className="atlas-page__lede">
            Three worlds suspended between heaven and the infernal deep. Only
            Elysia — the mortal realm — may be entered for now.
          </p>
        </header>

        <motion.div
          className="atlas-page__scene"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            className="atlas-page__art"
            src="/images/demise-atlas-realms.jpg"
            alt="The Atlas — Akasha above, Elysia in the middle, and Tenebris below, framed in antique gold."
            width={2048}
            height={1152}
          />

          {/* Soft blur veils for unavailable realms — Elysia stays sharp */}
          <div className="atlas-page__veil atlas-page__veil--akasha" aria-hidden>
            <img
              src="/images/demise-atlas-realms.jpg"
              alt=""
              width={2048}
              height={1152}
            />
          </div>
          <div className="atlas-page__veil atlas-page__veil--tenebris" aria-hidden>
            <img
              src="/images/demise-atlas-realms.jpg"
              alt=""
              width={2048}
              height={1152}
            />
          </div>

          <div
            className="atlas-page__soon atlas-page__soon--akasha"
            aria-label="Akasha — Coming soon"
          />
          <div
            className="atlas-page__soon atlas-page__soon--tenebris"
            aria-label="Tenebris — Coming soon"
          />

          <button
            type="button"
            className="atlas-page__hit atlas-page__hit--elysia"
            aria-label="Elysia — The mortal realm. View the Palomar map."
            onClick={onOpenElysia}
          >
            <span className="sr-only">View Elysia map</span>
          </button>
        </motion.div>
      </div>
    </div>
  )
}
