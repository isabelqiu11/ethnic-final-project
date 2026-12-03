export const chapters = [
  {
    number: '01',
    title: 'Historical context',
    to: '/history',
    dek: 'Older arrangements of land, labor, and harm, and the questions they let you ask of a new machine.',
  },
  {
    number: '02',
    title: "Prince George's County",
    to: '/prince-georges',
    dek: 'The U.S. case. Where data infrastructure is sited, and who is asked to live beside the building.',
  },
  {
    number: '03',
    title: 'Kenya',
    to: '/kenya',
    dek: 'The labor case. Who does the human work inside a system that calls itself automatic.',
  },
  {
    number: '04',
    title: 'Interactive game',
    to: '/game',
    dek: 'A way to practice reading a slogan before you let it stand in for evidence.',
  },
  {
    number: '05',
    title: 'Take action & sources',
    to: '/act',
    dek: 'The questions worth asking next, and the shelf where every citation will live.',
  },
]

export const lenses = [
  {
    id: 'LENS-01',
    term: 'Environmental racism',
    definition:
      'A way of seeing how pollution, extraction, and unwanted buildings are pushed onto communities of color through policy and power, while the benefits are enjoyed somewhere else. Cite the definition your course actually assigns.',
    task: 'Replace this working sentence with the wording and page from your assigned reading.',
  },
  {
    id: 'LENS-02',
    term: 'Colonial racial capitalism',
    definition:
      'A lens for how profit uses racial hierarchy and colonial relationships to decide whose land and labor can be treated as cheap. In this exhibition it is how you ask why the work of AI, and the burdens of AI, are organized across borders.',
    task: 'Add the reading that anchors this phrase before you present it as your framework.',
  },
]

export const prompts = [
  {
    id: 'essay',
    label: 'Essay help',
    kind: 'essay',
    text: 'Explain the causes of World War I in one paragraph.',
    aside: {
      labor:
        'An essay that looks effortless may still rest on data other people prepared. Treat that as a lead. Confirm it with a source.',
    },
  },
  {
    id: 'image',
    label: 'Make an image',
    kind: 'image',
    text: 'Make a picture of a rainy city at night.',
    aside: {
      power:
        'Image prompts are a useful place to ask whether heavier computation changes the bill. Measure that claim. Do not guess it.',
      water:
        'If a picture costs more electricity, ask whether cooling water changes with it. The answer belongs in a document, not in a hunch.',
    },
  },
  {
    id: 'email',
    label: 'Rewrite an email',
    kind: 'email',
    text: 'Rewrite this email so it sounds professional.',
    aside: {
      screen:
        'A small, ordinary task is still a fair test. The bill does not appear only when the request looks huge.',
    },
  },
]

export const layers = [
  {
    id: 'screen',
    num: '01',
    title: 'The screen',
    text: 'You are charged nothing, and the reply feels instant. A price of zero only describes your side of the counter.',
    task: 'If you quote a product’s price, cite the page where the company states it.',
  },
  {
    id: 'power',
    num: '02',
    title: 'Electricity',
    text: 'Somewhere, a building is drawing power so the answer can appear. Which grid, which plants, and whose air are research questions.',
    task: 'Add a source on data-center electricity. Do not invent a kilowatt figure.',
  },
  {
    id: 'water',
    num: '03',
    title: 'Water and heat',
    text: 'Servers make heat. Some buildings cool them with water. Which watershed, what method, and what permit?',
    task: 'Add the water or cooling document before you name a volume.',
  },
  {
    id: 'land',
    num: '04',
    title: 'Land',
    text: 'The building sits on real ground, chosen by someone. This exhibition follows that decision to Prince George’s County, Maryland.',
    task: 'Add the local record for the site. Leave demographics, developers, and votes blank until that record is in hand.',
  },
  {
    id: 'minerals',
    num: '05',
    title: 'Equipment',
    text: 'The machines begin with mined materials and manufacturing. A mineral, a place, or a harm needs a source before it gets a sentence.',
    task: 'Add a supply-chain source. Do not name a mine from memory.',
  },
  {
    id: 'labor',
    num: '06',
    title: 'Human labor',
    text: 'People label data and review content, including when a product says it learned on its own. This exhibition follows that work to Kenya. Leave wages and conditions blank until they are sourced, and do not add graphic detail from moderation.',
    task: 'Add a labor source: who hired the workers, for what task, and on what terms.',
  },
]
