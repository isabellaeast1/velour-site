import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Velour by Elena">
      <div className="hero__media">
        <motion.img
          className="hero__cover"
          src="/images/velour-homepage-cover-wide.png"
          alt="Velour — a clawed hand reaches for a glowing orb among dark flowers"
          width={1619}
          height={971}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <motion.div
        className="hero__footer"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="sr-only">Velour by Elena</h1>
        <p className="hero__line">
          Dark literary books — ruin, romance, and the quiet violence of time.
        </p>
        <a className="hero__cta" href="#series">
          <span className="hero__cta-dot" aria-hidden />
          Browse the books
        </a>
      </motion.div>
    </section>
  )
}
