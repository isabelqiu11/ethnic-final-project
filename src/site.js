export const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/history', label: 'History' },
  { to: '/prince-georges', label: 'U.S. Case' },
  { to: '/kenya', label: 'Kenya' },
  { to: '/game', label: 'Game' },
  { to: '/resources', label: 'Resources' },
]

export const placeholders = [
  {
    path: 'history',
    kicker: 'Later phase',
    title: 'Historical context',
    lede:
      'This page will connect the environmental and labor costs of AI to older patterns of environmental racism and colonial extraction. The essay is not written yet.',
  },
  {
    path: 'prince-georges',
    kicker: 'Case file · United States',
    title: "Prince George's County",
    lede:
      "This page will examine data-center development in Prince George's County, Maryland, and ask who lives with the energy, water, and land costs. Findings and citations are not filled in yet.",
  },
  {
    path: 'kenya',
    kicker: 'Case file · Kenya',
    title: 'Kenya',
    lede:
      'This page will examine the human work behind AI — labeling, checking, and moderating — and ask how colonial racial capitalism helps explain who does that work. Findings and citations are not filled in yet.',
  },
  {
    path: 'game',
    kicker: 'Later phase',
    title: 'Interactive game',
    lede:
      'A game will let you practice tracing a prompt back to labor and physical resources. It is not playable in this phase.',
  },
  {
    path: 'resources',
    kicker: 'Later phase',
    title: 'Take action and sources',
    lede:
      'Source notes, citation slots, and ways to act will be collected here. No research bibliography has been added yet.',
  },
]

export const laterPages = [
  {
    to: '/history',
    index: '03',
    title: 'Historical context',
    note: 'How these costs got their shape',
  },
  {
    to: '/game',
    index: '04',
    title: 'Interactive game',
    note: 'Practice reading a hidden bill',
  },
  {
    to: '/resources',
    index: '05',
    title: 'Take action and sources',
    note: 'Citations, once the research is in',
  },
]
