import { motion } from 'framer-motion'

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
}

const comingSoon = [
  {
    title: 'An unbidden Light',
    genre: 'Vampire romance',
    blurb: 'A romance of hunger, invitation, and light that arrives unasked.',
  },
  {
    title: 'petals',
    genre: 'Poetry',
    blurb: 'A poetry book that correlates to the Demise series.',
  },
] as const

type SeriesProps = {
  onEnterDemise?: () => void
}

export function Series({ onEnterDemise }: SeriesProps) {
  return (
    <section className="series" id="series" aria-labelledby="series-title">
      <div className="series__header">
        <p className="eyebrow">The shelf</p>
        <h2 className="section-title" id="series-title">
          Books
        </h2>
        <p className="lede">
          Dark literary titles from Velour by Elena. Demise is open — the rest
          of the shelf arrives soon.
        </p>
      </div>

      <div className="series__feature">
        <motion.figure className="cover" {...fadeUp}>
          <button
            type="button"
            className="cover__link"
            onClick={onEnterDemise}
            aria-label="Open Demise — The Riven"
          >
            <img
              className="cover__image"
              src="/images/demise-cover.png"
              alt="Demise Book I cover — an ornate bronze hourglass holding a face in falling sand above a dark voyage"
              width={720}
              height={1080}
            />
          </button>
        </motion.figure>

        <motion.div
          className="series__copy"
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.12 }}
        >
          <p className="series__book-label">Available · Ebook</p>
          <h3 className="series__book-title">Demise</h3>
          <p className="series__meta">By Elena · The Demise series</p>
          <p className="lede">
            Gothic hourglass, antique gold, and the long fall of sand. Open the
            book to enter The Riven — characters, lexicon, atlas, and the
            account that begins it all.
          </p>
          <div className="series__actions">
            <button type="button" className="hero__cta" onClick={onEnterDemise}>
              <span className="hero__cta-dot" aria-hidden />
              Enter The Riven
            </button>
            <a className="series__soon" href="#shop">
              Shop — Coming soon
            </a>
          </div>
        </motion.div>
      </div>

      <div className="series__teases" aria-label="Coming soon books">
        {comingSoon.map((book) => (
          <article key={book.title} className="tease">
            <div className="tease__placeholder" aria-hidden>
              <span className="tease__mark">Velour</span>
            </div>
            <div className="tease__body">
              <p className="tease__genre">{book.genre}</p>
              <h3 className="tease__title">{book.title}</h3>
              <p className="tease__blurb">{book.blurb}</p>
            </div>
            <span className="tease__status">Coming soon</span>
          </article>
        ))}
      </div>
    </section>
  )
}
