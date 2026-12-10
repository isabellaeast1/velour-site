import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useState } from 'react'

const synopsis = [
  [
    'My Moonflower,',
    'Though I am reticent,',
    'Fearful of breaking your prosperous spirit,',
    'The divinities and sluaghs linger nearby,',
    'Invisible to the unaided eye,',
    'They persist, derned in the realm between the departed and the living.',
    'Between Akasha and Tenebris abides the Riven.',
    'Here, Odiths flourish, guiding passing spirits,',
    'Leading them from obscurity to rest.',
    'Though your swevens may seem misplaced, do not falter,',
    'For hesitation shall only estrange you further from this abditory and the truth.',
    'A truth you cannot evade, and one that will not deign to confer nepenthe upon you.',
    'I was bidden to your cessation to procure your soul,',
    'Your spirit was ordained to pass,',
    'Yet it refused its egress.',
  ],
  [
    'Though I represent the dispiteous nature of spirits,',
    'My fealty remains bound to the ordainments of these souls.',
    'While your wraith may be more arduous to abate,',
    'It is still feasible.',
    'So, do not become lost in your pernocations,',
    'For wandering too far could lead you to stumble upon bitter, invidious entities.',
    'As your parastin, I shall keep vigil over you,',
    'But remain chary…',
    'For not all luster is virtuous,',
    'And not all umbrage breeds nefariousness.',
  ],
]

const sections = [
  {
    id: 'characters',
    num: '01',
    title: 'Characters',
    blurb: 'The faces behind the story.',
    inert: false,
    position: 'tl',
  },
  {
    id: 'atelier',
    num: '02',
    title: 'Atelier',
    blurb: 'Paper-from-scratch artwork.',
    inert: true,
    position: 'tr',
  },
  {
    id: 'lexicon',
    num: '03',
    title: 'Lexicon',
    blurb: 'The language of another world.',
    inert: false,
    position: 'bl',
  },
  {
    id: 'atlas',
    num: '04',
    title: 'Atlas',
    blurb: 'The world beyond the pages.',
    inert: false,
    position: 'br',
  },
] as const

type SectionId = (typeof sections)[number]['id']

type DemiseProps = {
  onNavigateHome?: (hash?: string) => void
}

function AtlasView({ onClose }: { onClose: () => void }) {
  const titleId = useId()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <motion.div
      className="atlas"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <button
        type="button"
        className="atlas__backdrop"
        aria-label="Close atlas"
        onClick={onClose}
      />

      <motion.div
        className="atlas__sheet"
        initial={{ opacity: 0, y: 28, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.99 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="atlas__header">
          <div>
            <p className="atlas__eyebrow">04 · Atlas</p>
            <h2 className="atlas__title" id={titleId}>
              The world beyond the pages
            </h2>
          </div>
          <button type="button" className="atlas__close" onClick={onClose}>
            Close
          </button>
        </header>

        <div className="atlas__stack">
          <div className="atlas__slot atlas__slot--soon" aria-label="Akasha map coming soon">
            <div className="atlas__slot-copy">
              <h3 className="atlas__slot-name">Akasha</h3>
              <p className="atlas__slot-status">Coming soon</p>
            </div>
          </div>

          <figure className="atlas__slot atlas__slot--map">
            <figcaption className="atlas__map-caption">
              <span className="atlas__slot-name">Palomar</span>
              <span className="atlas__map-sub">Elysia ✧ Earth</span>
            </figcaption>
            <div className="atlas__map-frame">
              <img
                className="atlas__map"
                src="/images/palomar-map.png"
                alt="Illustrated map of Palomar — Elysia, Earth. Coastal city with labeled districts, bridges, colleges, and gulf."
              />
            </div>
          </figure>

          <div className="atlas__slot atlas__slot--soon" aria-label="Tenebris map coming soon">
            <div className="atlas__slot-copy">
              <h3 className="atlas__slot-name">Tenebris</h3>
              <p className="atlas__slot-status">Coming soon</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Demise({ onNavigateHome }: DemiseProps) {
  const [active, setActive] = useState<SectionId | null>(null)
  const [atlasOpen, setAtlasOpen] = useState(false)
  const current = sections.find((s) => s.id === active)

  useEffect(() => {
    document.title = 'The Riven · Demise · Velour by Elena'
    return () => {
      document.title = 'VELOUR — by Elena'
    }
  }, [])

  const openSection = (id: SectionId) => {
    if (id === 'atlas') {
      setActive('atlas')
      setAtlasOpen(true)
      return
    }
    setActive((prev) => (prev === id ? null : id))
  }

  return (
    <div className="demise" id="demise">
      <motion.section
        className="demise__intro"
        aria-labelledby="demise-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          className="demise__intro-bg"
          src="/images/demise-moonflower-bg.png"
          alt=""
          width={2400}
          height={1400}
          decoding="async"
          aria-hidden
        />

        <div className="demise__intro-inner">
          <motion.figure
            className="demise__cover"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/images/demise-cover.png"
              alt="Demise Book I cover — an ornate bronze hourglass holding a face in falling sand above a dark voyage"
              width={720}
              height={1080}
            />
          </motion.figure>

          <motion.div
            className="demise__intro-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="demise__intro-label">Available · Ebook</p>
            <h1 className="demise__intro-title" id="demise-title">
              Demise
            </h1>
            <p className="demise__intro-meta">By Elena · The Demise series</p>
            <p className="demise__intro-blurb">
              Gothic hourglass, antique gold, and the long fall of sand. Open
              the book to enter The Riven — characters, lexicon, atlas, and the
              account that begins it all.
            </p>
            <a className="demise__intro-cta" href="#riven">
              <span className="demise__intro-cta-dot" aria-hidden />
              Enter The Riven
            </a>
          </motion.div>
        </div>

        <motion.div
          className="demise__synopsis"
          aria-labelledby="synopsis-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Book I · Synopsis</p>
          <h2 className="demise__synopsis-title" id="synopsis-title">
            My Moonflower
          </h2>
          <p className="demise__synopsis-credit">The account of Demise</p>

          <div className="demise__synopsis-body">
            {synopsis.map((stanza, i) => (
              <p
                key={i}
                className={`demise__stanza${i === 0 ? ' demise__stanza--open' : ''}`}
              >
                {stanza.map((line) => (
                  <span key={line} className="demise__line">
                    {line}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </motion.div>
      </motion.section>

      <div className="demise__frame">
        <motion.div
          className="demise__canvas"
          id="riven"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            className="demise__poster"
            src="/images/demise-riven.png"
            alt="The Riven — gothic stained-glass portal with dual portraits in a gold ring. Between the pulse of life and the stillness of death."
            width={1254}
            height={1254}
          />

          <h1 className="sr-only">The Riven</h1>

          <a
            className="demise__hit demise__hit--brand"
            href="/"
            aria-label="Back to Velour home"
            onClick={(e) => {
              e.preventDefault()
              onNavigateHome?.()
            }}
          />

          <nav className="demise__hit-nav" aria-label="Demise">
            <a
              href="/"
              className="demise__hit demise__hit--home"
              onClick={(e) => {
                e.preventDefault()
                onNavigateHome?.()
              }}
            >
              <span className="sr-only">Home</span>
            </a>
            <a
              href="/#series"
              className="demise__hit demise__hit--books"
              onClick={(e) => {
                e.preventDefault()
                onNavigateHome?.('series')
              }}
            >
              <span className="sr-only">Books</span>
            </a>
            <span className="demise__hit demise__hit--demise" aria-current="page">
              <span className="sr-only">Demise</span>
            </span>
            <a
              href="/#about"
              className="demise__hit demise__hit--journal"
              onClick={(e) => {
                e.preventDefault()
                onNavigateHome?.('about')
              }}
            >
              <span className="sr-only">Journal</span>
            </a>
          </nav>

          {sections.map((section) => {
            const isActive =
              active === section.id || (section.id === 'atlas' && atlasOpen)
            const className = `demise__hotspot demise__hotspot--${section.position}${
              isActive ? ' is-active' : ''
            }${section.inert ? ' is-inert' : ''}`

            if (section.inert) {
              // Atelier is baked into the poster; keep the hit inert
              return (
                <div
                  key={section.id}
                  className={className}
                  aria-disabled="true"
                  aria-label="Atelier"
                />
              )
            }

            return (
              <button
                key={section.id}
                type="button"
                className={className}
                aria-label={`${section.title}. ${section.blurb}`}
                aria-pressed={section.id === 'atlas' ? atlasOpen : active === section.id}
                onClick={() => openSection(section.id)}
              >
                <span className="sr-only">
                  {section.title}. {section.blurb}
                </span>
              </button>
            )
          })}
        </motion.div>

        {current && !current.inert && current.id !== 'atlas' ? (
          <motion.div
            key={current.id}
            className="demise__panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="demise__panel-num">{current.num}</p>
            <h2 className="demise__panel-title">{current.title}</h2>
            <p className="demise__panel-blurb">{current.blurb}</p>
          </motion.div>
        ) : null}
      </div>

      <AnimatePresence>
        {atlasOpen ? <AtlasView onClose={() => setAtlasOpen(false)} /> : null}
      </AnimatePresence>
    </div>
  )
}
