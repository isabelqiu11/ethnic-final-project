import raw from '../../content/works-cited.md?raw'

const PEOPLE = [
  { name: 'Amber Kim', marker: 'Amber' },
  { name: 'Isabel Qiu', marker: 'Isabel' },
  { name: 'Landon Fringer', marker: 'Landon' },
]

export function parseWorksCited(source) {
  const lines = source.replace(/^\uFEFF/, '').replace(/\r/g, '').split('\n')
  const entries = []
  const roleLines = []
  let mode = 'seek'

  for (const line of lines) {
    if (line.trim() === 'Works Cited') {
      mode = 'citations'
      continue
    }
    if (line.startsWith('Requirement #4')) {
      mode = 'roles'
      continue
    }
    if (!line.trim()) continue
    if (mode === 'citations') entries.push(line)
    if (mode === 'roles') roleLines.push(line)
  }

  const roles = PEOPLE.map((person) => {
    const line = roleLines.find((item) => item.startsWith(person.marker))
    const label = 'role:'
    const start = line.indexOf(label)
    return {
      name: person.name,
      description: line.slice(start + label.length + 1),
    }
  })

  return { entries, roles }
}

export const worksCited = parseWorksCited(raw)
