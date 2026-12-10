import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4])

  return (
    <section className="hero" id="top" ref={ref} aria-label="Velour by Elena">
      <motion.div className="hero__atmosphere" style={{ y }} aria-hidden>
        <img
          className="hero__cover-bg"
          src="/images/velour-homepage-cover.png"
          alt=""
          width={1200}
          height={1600}
        />
      </motion.div>
      <div className="hero__veil" aria-hidden />

      <motion.div className="hero__content" style={{ opacity }}>
        <h1 className="sr-only">Velour by Elena</h1>

        <motion.p
          className="hero__line"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          Dark literary books — ruin, romance, and the quiet violence of time.
        </motion.p>

        <motion.a
          className="hero__cta"
          href="#series"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__cta-dot" aria-hidden />
          Browse the books
        </motion.a>
      </motion.div>

      <p className="hero__scroll" aria-hidden>
        Scroll
      </p>
    </section>
  )
}
