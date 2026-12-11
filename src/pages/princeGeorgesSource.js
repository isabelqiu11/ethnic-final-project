import raw from '../../content/us-case-study.md?raw'
import { parseEssay } from './essay'

export const princeGeorgesLinks = [
  { token: '(NAACP & UMD CEEJH, 2026)', href: 'https://ceejh.org/' },
]

export const princeGeorgesEssay = parseEssay(raw, [
  'Introducing Prince George County and the Illusion of the Cloud',
  'Why Prince George County?',
  'Noise, Water, and Air Effects of the Brightseat Tech Park',
  'How do Big Tech Companies Benefit?',
  'Community Resistance',
])
