import raw from '../../content/looking-beyond.md?raw'
import { parseEssay } from './essay'

export const colonialismLinks = [
  { token: '(Arvin et. al 12)', href: 'https://doi.org/10.1353/ff.2013.0006' },
  { token: '(Salami 3)', href: 'https://doi.org/10.1017/dap.2024.75' },
]

export const colonialismEssay = parseEssay(raw, [
  'The European Colonial Model',
  'Settler Colonialism',
  'The Anthropocene and AI',
])
