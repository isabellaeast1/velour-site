import { motion } from 'framer-motion'
import { BookFeature } from './BookFeature'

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
    <section
      className="series moonflower-ground"
      id="series"
      aria-labelledby="series-title"
    >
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

      <motion.div {...fadeUp}>
        <BookFeature onEnter={onEnterDemise} />
      </motion.div>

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
