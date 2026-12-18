import type { Lens } from './types'

export interface LensDefinition {
  id: Lens
  title: string
  summary: string
  /** True when the current CLI behaves this way today. Others are UI previews. */
  matchesCli: boolean
}

export const LENSES: LensDefinition[] = [
  {
    id: 'general',
    title: 'General',
    summary: 'Concrete defaults, limits, thresholds, fallbacks, and timeouts.',
    matchesCli: true,
  },
  {
    id: 'backend',
    title: 'Backend',
    summary: 'Server behavior and configuration: handlers, queues, retries, env defaults.',
    matchesCli: false,
  },
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'UI behavior and client defaults: debounce windows, page sizes, cache lifetimes.',
    matchesCli: false,
  },
  {
    id: 'security',
    title: 'Security',
    summary: 'Verified controls only — token lifetimes, input limits, hashing settings. Never labels a vulnerability without evidence.',
    matchesCli: false,
  },
  {
    id: 'system-design',
    title: 'Design defense',
    summary: 'Architecture choices visible in code, plus one ungraded reflection prompt to open follow-up discussion.',
    matchesCli: false,
  },
]

export function getLens(id: Lens) {
  return LENSES.find((lens) => lens.id === id) ?? LENSES[0]
}
