import { motion } from 'framer-motion'
import { useEffect } from 'react'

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

const rivenNodes = [
  {
    id: 'characters',
    num: '01',
    title: 'Characters',
    blurb: 'The people who shape the story.',
    position: 'tl',
    /** Ring-only hit — matches requested 01 circle (not the whole label stack) */
    clickable: 'ring' as const,
  },
  {
    id: 'atelier',
    num: '02',
    title: 'Atelier',
    blurb: 'Artwork and world lore.',
    position: 'tr',
    clickable: false as const,
  },
  {
    id: 'lexicon',
    num: '03',
    title: 'Lexicon',
    blurb: 'The language of another world.',
    position: 'bl',
    clickable: false as const,
  },
  {
    id: 'atlas',
    num: '04',
    title: 'Atlas',
    blurb: 'The lands beyond the pages.',
    position: 'br',
    clickable: 'node' as const,
  },
] as const

const seriesBooks = [
  { id: 'i', label: 'Book I', current: true },
  { id: 'ii', label: 'Book II', current: false },
  { id: 'iii', label: 'Book III', current: false },
  { id: 'iv', label: 'Book IV', current: false },
  { id: 'v', label: 'Book V', current: false },
  { id: 'vi', label: 'Book VI', current: false },
  { id: 'vii', label: 'Book VII', current: false },
  { id: 'viii', label: 'Book VIII', current: false },
  { id: 'ix', label: 'Book IX', current: false },
  { id: 'x', label: 'Book X', current: false },
] as const

type DemiseProps = {
  onNavigateHome?: (hash?: string) => void
  onNavigateAtlas?: () => void
  onNavigateCharacters?: () => void
}

export function Demise({
  onNavigateHome,
  onNavigateAtlas,
  onNavigateCharacters,
}: DemiseProps) {
  useEffect(() => {
    document.title = 'The Riven · Demise · Velour by Elena'
    return () => {
      document.title = 'VELOUR — by Elena'
    }
  }, [])

  return (
    <div className="demise moonflower-ground" id="demise">
      <button
        type="button"
        className="demise__home-back"
        onClick={() => onNavigateHome?.()}
      >
        ← Back to Home
      </button>

      <motion.section
        className="demise__intro"
        aria-labelledby="demise-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="book-feature">
          <motion.figure
            className="cover book-feature__cover"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              className="cover__image"
              src="/images/demise-cover.png"
              alt="Demise Book I cover — an ornate bronze hourglass holding a face in falling sand above a dark voyage"
              width={720}
              height={1080}
            />
          </motion.figure>

          <motion.div
            className="book-feature__copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="book-feature__label">Available · Ebook</p>
            <h1 className="book-feature__title" id="demise-title">
              Demise
            </h1>
            <p className="book-feature__meta">By Elena · The Demise series</p>
            <p className="book-feature__blurb">
              Gothic hourglass, antique gold, and the long fall of sand. Open
              the book to enter The Riven — characters, lexicon, atlas, and the
              account that begins it all.
            </p>
            <div className="book-feature__cta-row">
              <a className="hero__cta book-feature__cta" href="#riven">
                <span className="hero__cta-dot" aria-hidden />
                Enter The Riven
              </a>
              <span
                className="hero__cta book-feature__cta book-feature__cta--soon"
                aria-disabled="true"
                role="link"
              >
                <span className="hero__cta-dot" aria-hidden />
                <span className="book-feature__cta-stack">
                  <span>Check out</span>
                  <span className="book-feature__cta-soon">Coming soon</span>
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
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
            src="/images/demise-riven-full.jpg"
            alt="The Riven — stained-glass portal framed by morning-glory vines in a gothic cathedral. Between the living and the dead, where time runs slower."
            width={1024}
            height={576}
            decoding="async"
            fetchPriority="high"
          />

          <div className="demise__ui">
            <a
              className="demise__brand"
              href="/"
              aria-label="Demise — back to Velour home"
              onClick={(e) => {
                e.preventDefault()
                onNavigateHome?.()
              }}
            >
              <span className="demise__brand-star" aria-hidden>
                ✦
              </span>
              <span className="demise__brand-title">Demise</span>
              <span className="demise__brand-sub">The Demise Series</span>
              <span className="demise__brand-rule" aria-hidden />
            </a>

            <nav className="demise__books" aria-label="The Demise series">
              <span className="demise__books-rule" aria-hidden />
              {seriesBooks.map((book) => (
                <span
                  key={book.id}
                  className={`demise__book${book.current ? ' is-current' : ''}`}
                  {...(book.current ? { 'aria-current': 'page' as const } : {})}
                >
                  {book.label}
                </span>
              ))}
              <span className="demise__books-foot" aria-hidden>
                <span className="demise__books-rule" />
                <span className="demise__books-star">✦</span>
              </span>
            </nav>

            <div className="demise__portal">
              <h2 className="demise__portal-title">The Riven</h2>
              <p className="demise__portal-tag">
                Between the living and the dead, where time runs slower.
              </p>
              <span className="demise__ornament" aria-hidden />
            </div>

            {rivenNodes.map((node) => {
              const baseClass = `demise__node demise__node--${node.position}`
              const onNodeNavigate = () => {
                if (node.id === 'atlas') onNavigateAtlas?.()
                if (node.id === 'characters') onNavigateCharacters?.()
              }

              const labels = (
                <>
                  <span className="demise__node-title">{node.title}</span>
                  <span className="demise__node-blurb">{node.blurb}</span>
                  {(node.position === 'bl' || node.position === 'br') && (
                    <span className="demise__ornament demise__ornament--node" aria-hidden />
                  )}
                </>
              )

              const ring = (
                <>
                  <span className="demise__node-arc" aria-hidden />
                  <span className="demise__node-ring">{node.num}</span>
                </>
              )

              if (node.clickable === 'ring') {
                return (
                  <div key={node.id} className={baseClass}>
                    <button
                      type="button"
                      className="demise__node-hit"
                      aria-label={`${node.title}. ${node.blurb}`}
                      onClick={onNodeNavigate}
                    >
                      {ring}
                    </button>
                    {labels}
                  </div>
                )
              }

              if (node.clickable === 'node') {
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`${baseClass} is-clickable`}
                    aria-label={`${node.title}. ${node.blurb}`}
                    onClick={onNodeNavigate}
                  >
                    <span className="demise__node-num" aria-hidden>
                      {ring}
                    </span>
                    {labels}
                  </button>
                )
              }

              return (
                <div key={node.id} className={baseClass}>
                  <span className="demise__node-num" aria-hidden>
                    {ring}
                  </span>
                  {labels}
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
