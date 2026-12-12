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
  /** Optional line breaks for the poster quote (preserves designed wrapping) */
  quoteLines?: string[]
  traits?: string[]
  sections?: CharacterSection[]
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
  },
  {
    id: 'bella-briar',
    name: 'Bella Briar',
    num: '03',
    introArtSrc: '/images/characters/bella-briar.jpg',
    introArtAlt:
      'Bella Briar — dark glossy curls, silver hoop earrings, and a burgundy halter, lit by candlelight beside stacked books, a mortar and pestle, lavender sprigs, and a golden fracture of light.',
    quote:
      'Some truths are not spoken—they are felt, practiced, and called into being.',
    quoteLines: [
      'Some truths',
      'are not spoken—',
      'they are felt,',
      'practiced,',
      'and called',
      'into being.',
    ],
    traits: ['Introspective', 'Devoted', 'Intuitive'],
    sections: characterSections,
  },
  {
    id: 'ruby-valentine',
    name: 'Ruby Valentine',
    num: '04',
    introArtSrc: '/images/characters/ruby-valentine.jpg',
    introArtAlt:
      'Ruby Valentine — magenta waves, freckles, a burgundy lace camisole under a black leather jacket, looking back over her shoulder beside hibiscus, a golden fracture revealing a horse, shopping bags, and a shooting range still life.',
    quote: "I've survived worse—and I'll keep surviving.",
    quoteLines: [
      "I've survived worse—",
      "and I'll keep surviving.",
    ],
    traits: ['Outspoken', 'Resilient', 'Protective'],
    sections: characterSections,
  },
  {
    id: 'kim-rahman',
    name: 'Kim Rahman',
    num: '05',
    introArtSrc: '/images/characters/kim-rahman.jpg',
    introArtAlt:
      'Kim Rahman — long dark hair, freckles, multiple ear piercings, and a blood-spattered cream shirt, looking back over her shoulder beside white lilies and a golden fracture revealing a forensic workspace.',
    epithet: 'The Undertaker',
    quote:
      'Death taught me precision. But survival taught me speed.',
    quoteLines: [
      'Death taught me precision.',
      'But survival taught me speed.',
    ],
    traits: ['Tenacious', 'Observant', 'Disciplined'],
    sections: characterSections,
  },
  {
    id: 'chanel-holland',
    name: 'Chanel Holland',
    num: '06',
    introArtSrc: '/images/characters/chanel-holland.jpg',
    introArtAlt:
      'Chanel Holland — messy pink hair, freckles, gold hoops and cameo necklace, a lace-trimmed bustier under a brown leather jacket, looking back over her shoulder beside pink camellias and a golden fracture revealing shopping bags, perfume, and a notebook.',
    quote:
      'Kindness costs nothing, but it can change everything.',
    quoteLines: [
      'Kindness costs nothing,',
      'but it can change',
      'everything.',
    ],
    traits: ['Kindhearted', 'Artistic', 'Thoughtful'],
    sections: characterSections,
  },
  {
    id: 'valeri-everson',
    name: 'Valeri Everson',
    num: '07',
    introArtSrc: '/images/characters/valeri-everson.jpg',
    introArtAlt:
      'Valeri Everson — dark wavy hair, gold hoops and a cross pendant, a shimmering black bodice under a burgundy fur coat, looking back over her shoulder beside white magnolias and a golden fracture revealing shopping bags, a crucifix, candlelight, a leather book, and pearls.',
    quote:
      'Purity is a standard I expect from myself—and everyone else.',
    quoteLines: [
      'Purity',
      'is a standard',
      'I expect',
      'from myself—',
      'and everyone',
      'else.',
    ],
    traits: ['Manipulative', 'Ambitious', 'Devoted'],
    sections: characterSections,
  },
]
