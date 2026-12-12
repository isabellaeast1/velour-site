/**
 * Demise character directory — add entries as portraits and approved copy arrive.
 * Do not invent lore beyond what Isabella provides in artwork / design references.
 */

export type CharacterSection = {
  id: 'identity' | 'quotes' | 'aspirations' | 'flora' | string
  label: string
  /** Optional body copy when supplied — omit rather than invent */
  body?: string
}

export type CharacterEntry = {
  id: string
  name: string
  /** Display order label, e.g. 01 */
  num: string
  /** Exact character introduction artwork (no baked UI) */
  introArtSrc: string
  introArtAlt: string
  /** Optional epithet under the name */
  epithet?: string
  quote?: string
  traits?: string[]
  sections?: CharacterSection[]
  /** Legacy directory fields (optional) */
  summary?: string
  lore?: string
  portraitSrc?: string
  portraitAlt?: string
}

export const characters: CharacterEntry[] = [
  {
    id: 'kiana-aoibhe',
    name: 'Kiana Aoibhe',
    num: '01',
    introArtSrc: '/images/characters/kiana-aoibhe.jpg',
    introArtAlt:
      'Kiana Aoibhe — auburn curls and a burgundy strapless gown, looking back over her shoulder beside a golden fracture of light, moonflowers, and a dim pool room.',
    quote:
      'I will fight for my life, but I will fight harder for the people I love.',
    traits: ['Resilient', 'Persistent', 'Discerning'],
    sections: [
      { id: 'identity', label: 'Identity' },
      { id: 'quotes', label: 'Quotes' },
      { id: 'aspirations', label: 'Aspirations' },
      { id: 'flora', label: 'Flora' },
    ],
  },
]
