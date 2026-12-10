import { motion } from 'framer-motion'

const coverSrc = '/images/velour-homepage-cover.png'

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Velour by Elena">
      <div className="hero__atmosphere" aria-hidden>
        <img
          className="hero__atmosphere-img"
          src="/images/velour-hero-atmosphere.png"
          alt=""
          width={2560}
          height={1440}
          decoding="async"
        />
      </div>

      <div className="hero__stage">
        <motion.img
          className="hero__cover"
          src={coverSrc}
          alt="Velour — a clawed hand reaches for a glowing orb among dark flowers"
          width={1153}
          height={1364}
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
