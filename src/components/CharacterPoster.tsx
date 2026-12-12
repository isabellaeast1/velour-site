import { useState } from 'react'
import type { CharacterEntry } from '../data/characters'

type CharacterPosterProps = {
  character: CharacterEntry
}

function SectionIcon({ id }: { id: string }) {
  switch (id) {
    case 'identity':
      /* Crescent cradling a star */
      return (
        <svg className="char-poster__icon" viewBox="0 0 40 40" aria-hidden>
          <path
            d="M24 8a12 12 0 1 0 0 24 10 10 0 0 1 0-24z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          <path
            d="M27 14l.7 2.2H30l-1.8 1.35.7 2.2L27 18.5l-1.9 1.25.7-2.2L24 16.2h2.3z"
            fill="currentColor"
          />
        </svg>
      )
    case 'quotes':
      return (
        <svg className="char-poster__icon" viewBox="0 0 40 40" aria-hidden>
          <path
            d="M9 12l11 3v16l-11-3V12zm22 0l-11 3v16l11-3V12z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M13 17.5l4 .9M13 21l5 1.1M13 24.5l4 .9M23 17.5l4 .9M23 21l5 1.1M23 24.5l4 .9"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      )
    case 'aspirations':
      return (
        <svg className="char-poster__icon" viewBox="0 0 40 40" aria-hidden>
          <path
            d="M20 4l1.2 10.2L31.5 9 24 18.5 36 20 24 21.5 31.5 31 21.2 25.8 20 36l-1.2-10.2L8.5 31 16 21.5 4 20l12-1.5L8.5 9l10.3 5.2z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'flora':
      return (
        <svg className="char-poster__icon" viewBox="0 0 40 40" aria-hidden>
          <path
            d="M20 7c2.2 4.2 2.2 7.2 0 11.5C17.8 14.2 17.8 11.2 20 7zm0 26c-2.2-4.2-2.2-7.2 0-11.5 2.2 4.3 2.2 7.3 0 11.5zM7 20c4.2-2.2 7.2-2.2 11.5 0-4.3 2.2-7.3 2.2-11.5 0zm26 0c-4.2-2.2-7.2-2.2-11.5 0 4.3 2.2 7.3 2.2 11.5 0z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M12.5 12.5c3.5 1.5 5.5 3.5 7.5 7.5-4-2-6-4-7.5-7.5zm15 15c-3.5-1.5-5.5-3.5-7.5-7.5 4 2 6 4 7.5 7.5zM27.5 12.5c-3.5 1.5-5.5 3.5-7.5 7.5 4-2 6-4 7.5-7.5zm-15 15c3.5-1.5 5.5-3.5 7.5-7.5-4 2-6 4-7.5 7.5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="20" cy="20" r="1.6" fill="currentColor" />
        </svg>
      )
    default:
      return (
        <span className="char-poster__icon-dot" aria-hidden>
          ✦
        </span>
      )
  }
}

export function CharacterPoster({ character }: CharacterPosterProps) {
  const [paintingRevealed, setPaintingRevealed] = useState(false)
  const nameParts = character.name.split(/\s+/)
  const firstName = nameParts[0] ?? character.name
  const restName = nameParts.slice(1).join(' ')
  const quoteLines =
    character.quoteLines && character.quoteLines.length > 0
      ? character.quoteLines
      : character.quote
        ? [character.quote]
        : null
  const easel = character.easelReveal

  return (
    <article
      className="char-poster"
      id={`character-${character.id}`}
      aria-labelledby={`character-title-${character.id}`}
    >
      <img
        className="char-poster__art"
        src={character.introArtSrc}
        alt={character.introArtAlt}
        width={935}
        height={1024}
        decoding="async"
      />

      {easel ? (
        <>
          {/* Static painting underlay — never moves or regenerates */}
          <div
            className="char-poster__painting"
            style={{
              left: `${easel.left}%`,
              top: `${easel.top}%`,
              width: `${easel.width}%`,
              height: `${easel.height}%`,
            }}
            aria-hidden={!paintingRevealed}
          >
            <img
              src={easel.paintingSrc}
              alt={paintingRevealed ? easel.paintingAlt : ''}
              decoding="async"
              draggable={false}
            />
          </div>

          {/* Cloth-only overlay — primary motion from reference video */}
          <button
            type="button"
            className={
              paintingRevealed
                ? 'char-poster__cloth is-revealed'
                : 'char-poster__cloth'
            }
            style={{
              left: `${easel.left}%`,
              top: `${easel.top}%`,
              width: `${easel.width}%`,
              height: `${easel.height}%`,
            }}
            aria-label="Lift the cloth to reveal the painting"
            aria-expanded={paintingRevealed}
            disabled={paintingRevealed}
            onClick={() => setPaintingRevealed(true)}
          >
            <img
              src={easel.clothSrc}
              alt=""
              decoding="async"
              draggable={false}
            />
          </button>

          {easel.candleFlame ? (
            <div
              className="char-poster__candle"
              style={{
                left: `${easel.candleFlame.left}%`,
                top: `${easel.candleFlame.top}%`,
                width: `${easel.candleFlame.width}%`,
                height: `${easel.candleFlame.height}%`,
              }}
              aria-hidden
            >
              <img
                className="char-poster__candle-flame"
                src={easel.candleFlame.src}
                alt=""
                decoding="async"
                draggable={false}
              />
              <span className="char-poster__candle-glow" />
            </div>
          ) : null}

          {easel.hair ? (
            <div
              className={
                paintingRevealed
                  ? 'char-poster__hair is-revealed'
                  : 'char-poster__hair'
              }
              style={{
                left: `${easel.hair.left}%`,
                top: `${easel.hair.top}%`,
                width: `${easel.hair.width}%`,
                height: `${easel.hair.height}%`,
              }}
              aria-hidden
            >
              <img
                src={easel.hair.src}
                alt=""
                decoding="async"
                draggable={false}
              />
            </div>
          ) : null}
        </>
      ) : null}

      <div className="char-poster__ui">
        <header className="char-poster__masthead">
          <p className="char-poster__series">Demise</p>
          <div className="char-poster__rule" aria-hidden>
            <span className="char-poster__rule-line" />
            <span className="char-poster__rule-star">✦</span>
            <span className="char-poster__rule-line" />
          </div>
          <p className="char-poster__kicker">Character Introduction</p>
        </header>

        {quoteLines ? (
          <blockquote className="char-poster__quote">
            <p>
              {quoteLines.map((line, i) => (
                <span key={`${character.id}-quote-${i}`}>
                  {i > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </p>
          </blockquote>
        ) : null}

        <div className="char-poster__identity">
          <div className="char-poster__celestial" aria-hidden>
            <span className="char-poster__orbit" />
            <span className="char-poster__orbit char-poster__orbit--inner" />
            <span className="char-poster__cross char-poster__cross--v" />
            <span className="char-poster__cross char-poster__cross--h" />
            <span className="char-poster__north">✦</span>
          </div>
          <h2
            className="char-poster__name"
            id={`character-title-${character.id}`}
          >
            <span className="char-poster__name-first">{firstName}</span>
            {restName ? (
              <span className="char-poster__name-rest">{restName}</span>
            ) : null}
          </h2>
          {character.epithet ? (
            <p className="char-poster__epithet">{character.epithet}</p>
          ) : null}
        </div>

        {character.traits && character.traits.length > 0 ? (
          <div className="char-poster__traits-wrap">
            <span className="char-poster__traits-ornament" aria-hidden>
              <span>☽</span>
              <span className="char-poster__traits-diamond">◆</span>
              <span>☾</span>
            </span>
            <p className="char-poster__traits">
              {character.traits.map((trait, i) => (
                <span key={trait}>
                  {i > 0 ? (
                    <span className="char-poster__traits-sep" aria-hidden>
                      {' '}
                      ♦{' '}
                    </span>
                  ) : null}
                  {trait}
                </span>
              ))}
            </p>
          </div>
        ) : null}

        {character.sections && character.sections.length > 0 ? (
          <nav className="char-poster__sections" aria-label="Character facets">
            {character.sections.map((section) => (
              <div key={section.id} className="char-poster__section">
                <SectionIcon id={section.id} />
                <span className="char-poster__section-label">{section.label}</span>
                {section.body ? (
                  <p className="char-poster__section-body">{section.body}</p>
                ) : null}
              </div>
            ))}
          </nav>
        ) : null}
      </div>
    </article>
  )
}
