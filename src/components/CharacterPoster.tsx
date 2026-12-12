import type { CharacterEntry } from '../data/characters'

type CharacterPosterProps = {
  character: CharacterEntry
}

function SectionIcon({ id }: { id: string }) {
  switch (id) {
    case 'identity':
      return (
        <svg className="char-poster__icon" viewBox="0 0 32 32" aria-hidden>
          <path
            d="M10 22c4-7 8-7 12 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M16 8l1.1 3.4H21l-2.8 2.1.9 3.5L16 15.2l-3.1 1.8.9-3.5L11 11.4h3.9z"
            fill="currentColor"
          />
        </svg>
      )
    case 'quotes':
      return (
        <svg className="char-poster__icon" viewBox="0 0 32 32" aria-hidden>
          <path
            d="M9 10h14v12H9z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M12 14h8M12 18h6" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
    case 'aspirations':
      return (
        <svg className="char-poster__icon" viewBox="0 0 32 32" aria-hidden>
          <path
            d="M16 5l1.6 6.2H24l-5.1 3.8 1.9 6.2L16 17.6l-4.8 3.6 1.9-6.2L8 11.2h6.4z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'flora':
      return (
        <svg className="char-poster__icon" viewBox="0 0 32 32" aria-hidden>
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
          <path
            d="M16 7c2 3 2 5 0 8-2-3-2-5 0-8zm0 18c-2-3-2-5 0-8 2 3 2 5 0 8zM7 16c3-2 5-2 8 0-3 2-5 2-8 0zm18 0c-3-2-5-2-8 0 3 2 5 2 8 0z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          />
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
  const nameParts = character.name.split(/\s+/)
  const firstName = nameParts[0] ?? character.name
  const restName = nameParts.slice(1).join(' ')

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

      <div className="char-poster__ui">
        <header className="char-poster__masthead">
          <p className="char-poster__series">Demise</p>
          <p className="char-poster__kicker">
            <span className="char-poster__kicker-line" aria-hidden />
            <span className="char-poster__kicker-star" aria-hidden>
              ✦
            </span>
            <span>Character Introduction</span>
            <span className="char-poster__kicker-star" aria-hidden>
              ✦
            </span>
            <span className="char-poster__kicker-line" aria-hidden />
          </p>
        </header>

        {character.quote ? (
          <blockquote className="char-poster__quote">
            <p>“{character.quote}”</p>
          </blockquote>
        ) : null}

        <div className="char-poster__identity">
          <div className="char-poster__celestial" aria-hidden>
            <span className="char-poster__orbit" />
            <span className="char-poster__orbit char-poster__orbit--inner" />
            <span className="char-poster__north">✦</span>
          </div>
          <p className="char-poster__num">{character.num}</p>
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
              ☽ ◆ ☾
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
