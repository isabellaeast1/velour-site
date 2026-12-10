import { motion } from 'framer-motion'

type BookFeatureProps = {
  titleId?: string
  /** Home shelf: open Demise. Demise page: jump to #riven. */
  onEnter?: () => void
  href?: string
}

export function BookFeature({ titleId, onEnter, href }: BookFeatureProps) {
  const cta = href ? (
    <a className="book-feature__hit" href={href}>
      Enter The Riven
    </a>
  ) : (
    <button
      type="button"
      className="book-feature__hit"
      onClick={onEnter}
      aria-label="Enter The Riven"
    >
      Enter The Riven
    </button>
  )

  return (
    <motion.div
      className="book-feature"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <img
        className="book-feature__art"
        src="/images/book-feature-exact.jpg"
        alt="Demise — Available ebook. Gothic hourglass cover beside Available · Ebook, Demise, By Elena · The Demise series, short blurb, and Enter The Riven."
        width={1024}
        height={423}
      />
      <div className="sr-only">
        <p>Available · Ebook</p>
        <h2 id={titleId}>Demise</h2>
        <p>By Elena · The Demise series</p>
        <p>
          Gothic hourglass, antique gold, and the long fall of sand. Open the
          book to enter The Riven — characters, lexicon, atlas, and the account
          that begins it all.
        </p>
      </div>
      {cta}
    </motion.div>
  )
}
