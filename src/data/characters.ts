/**
 * Demise character directory — add entries here as portraits and copy are approved.
 * Do not invent names, bios, or relationships; only publish what Isabella provides.
 */
export type CharacterEntry = {
  id: string
  name: string
  /** Optional epithet / role line under the name */
  epithet?: string
  /** Short description shown in the directory */
  summary: string
  /** Optional longer lore block */
  lore?: string
  /** Public image path under /images — omit until portrait is supplied */
  portraitSrc?: string
  portraitAlt?: string
}

export const characters: CharacterEntry[] = [
  // Populate from approved Demise character assets & copy only.
]
