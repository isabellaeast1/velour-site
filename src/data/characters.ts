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

/** Percentage box relative to the intro art frame */
export type CharacterArtBox = {
  left: number
  top: number
  width: number
  height: number
}

/**
 * Layered easel reveal — original intro art stays untouched.
 * Painting is a static underlay; cloth / candle / hair are separate overlays
 * cut from existing pixels (never regenerated).
 */
export type CharacterEaselReveal = {
  left: number
  top: number
  width: number
  height: number
  /** Static uncovered painting layer (does not animate) */
  paintingSrc: string
  paintingAlt: string
  /** Burgundy cloth cutout from the original artwork */
  clothSrc: string
  /** Optional candle-flame cutout from the original artwork */
  candleFlame?: CharacterArtBox & { src: string }
  /** Optional hair-curl cutout from the original artwork */
  hair?: CharacterArtBox & { src: string }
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
  /** Optional line breaks for the poster quote (preserves designed wrapping) */
  quoteLines?: string[]
  traits?: string[]
  sections?: CharacterSection[]
  /** Optional burgundy-cloth reveal over the easel painting */
  easelReveal?: CharacterEaselReveal
  /** Legacy directory fields (optional) */
  summary?: string
  lore?: string
  portraitSrc?: string
  portraitAlt?: string
}

const characterSections: CharacterSection[] = [
  { id: 'identity', label: 'Identity' },
  { id: 'quotes', label: 'Quotes' },
  { id: 'aspirations', label: 'Aspirations' },
  { id: 'flora', label: 'Flora' },
]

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
    quoteLines: [
      'I will fight for my life,',
      'but I will fight harder',
      'for the people I love.',
    ],
    traits: ['Resilient', 'Persistent', 'Discerning'],
    sections: characterSections,
  },
  {
    id: 'sarah-briar',
    name: 'Sarah Briar',
    num: '02',
    introArtSrc: '/images/characters/sarah-briar.jpg',
    introArtAlt:
      'Sarah Briar — dark curly hair, gold hoop earrings, and an ivory off-shoulder wrap, looking back over her shoulder beside a golden fracture revealing an easel, brushes, and candlelight, with red-orange zinnias.',
    quote:
      'Grief may have changed me, but it will never silence my joy.',
    quoteLines: [
      'Grief may have changed me,',
      'but it will never silence my joy.',
    ],
    traits: ['Vivacious', 'Artistic', 'Unyielding'],
    sections: characterSections,
    easelReveal: {
      left: 81.3906,
      top: 27.1484,
      width: 18.3027,
      height: 42.1875,
      paintingSrc: '/images/characters/sarah-briar-painting-static.png',
      paintingAlt:
        'Charcoal sketch on Sarah’s easel — a gaunt grinning face with hollow eyes, fully uncovered.',
      clothSrc: '/images/characters/sarah-briar-cloth.png',
      candleFlame: {
        src: '/images/characters/sarah-briar-candle-flame.png',
        left: 94.9898,
        top: 62.207,
        width: 2.6585,
        height: 3.3203,
      },
      hair: {
        src: '/images/characters/sarah-briar-hair.png',
        left: 57.9755,
        top: 15.918,
        width: 19.9387,
        height: 39.0625,
      },
    },
  },
]
