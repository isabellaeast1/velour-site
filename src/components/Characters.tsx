import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { characters } from '../data/characters'
import { CharacterPoster } from './CharacterPoster'

type CharactersProps = {
  onBackToRiven?: () => void
}

export function Characters({ onBackToRiven }: CharactersProps) {
  useEffect(() => {
    document.title = 'Characters · Demise · Velour by Elena'
    return () => {
      document.title = 'VELOUR — by Elena'
    }
  }, [])

  const scrollToArchive = () => {
    document
      .getElementById('characters-archive')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="characters-page moonflower-ground">
      <section className="characters-cover" aria-label="Characters 01 cover">
        <motion.img
          className="characters-cover__art"
          src="/images/characters-01-cover.jpg"
          alt="Characters 01 — a dual-natured woman whose face is split by a luminous fracture, flanked by a hooded reaper, a crow, and an ornate scythe."
          width={1024}
          height={576}
          decoding="async"
          fetchPriority="high"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="characters-cover__ui">
          {onBackToRiven ? (
            <button
              type="button"
              className="atlas-page__back characters-cover__back"
              onClick={onBackToRiven}
            >
              ← The Riven
            </button>
          ) : null}

          <div className="characters-cover__titles">
            <p className="characters-cover__eyebrow">01 · Characters</p>
            <h1 className="characters-cover__title">Characters</h1>
            <p className="characters-cover__lede">
              The people who shape the story.
            </p>
          </div>

          <button
            type="button"
            className="hero__cta characters-cover__cta"
            onClick={scrollToArchive}
          >
            <span className="hero__cta-dot" aria-hidden />
            Enter the archive
          </button>
        </div>
      </section>

      <div className="characters-archive" id="characters-archive">
        <header className="characters-page__header characters-archive__header">
          <p className="eyebrow">01 · Characters</p>
          <h2 className="characters-page__title">The archive</h2>
          <p className="characters-page__lede">
            Portrait plates and accounts of those who dwell in Demise.
          </p>
        </header>

        {characters.length === 0 ? (
          <motion.section
            className="characters-page__empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Character directory"
          >
            <span className="characters-page__ornament" aria-hidden>
              ✦
            </span>
            <p className="characters-page__empty-copy">
              The faces behind the story will gather here. Portrait plates and
              accounts appear as each Demise character is revealed.
            </p>
          </motion.section>
        ) : (
          <div className="characters-archive__posters" role="list">
            {characters.map((character) => (
              <div key={character.id} role="listitem">
                <CharacterPoster character={character} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
