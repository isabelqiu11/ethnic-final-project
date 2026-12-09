import raw from '../../content/kenya.md?raw'

const HEADING = /^(\d+)\.\s/

export function parseKenyaEssay(source) {
  const lines = source.replace(/^\uFEFF/, '').split('\n')
  let title = ''
  const sections = []
  let current = null

  for (const rawLine of lines) {
    const line = rawLine.replace(/\r$/, '')
    if (!title) {
      if (line.trim()) title = line
      continue
    }
    const heading = line.match(HEADING)
    if (heading) {
      current = { id: `kenya-${heading[1]}`, heading: line, paragraphs: [] }
      sections.push(current)
      continue
    }
    if (!line.trim() || !current) continue
    current.paragraphs.push(line)
  }

  return { title, sections }
}

export const kenyaEssay = parseKenyaEssay(raw)
