import portrait from '../public/images/hero-portrait.webp';
import portraitMask from './components/hero/portrait-mask.svg';

export const profile = {
  name: 'Fahim Muhammad Khan',
  portrait: {
    path: portrait,
    mask: portraitMask,
    alt: 'A studio portrait of a fictional person',
    caption: 'Placeholder portrait',
  },
  email: '',
  links: [],
  profession: 'Product & Interaction Designer',
  intro: ['Digital experiences', 'shaped with care.'],
  summary: 'An exploration of product design, interaction, and the systems behind everyday interfaces.',
  bio: [
    'I’m Fahim Muhammad Khan. This portfolio is a place for exploring how interfaces look, feel, and respond.',
    'The concept work here ranges from everyday product flows to the small moments of motion that make an interface easier to understand.',
  ],
};

export const credentials = [
  { title: 'Lectures & mentorship', entries: [] },
  { title: 'Awards & recognition', entries: [] },
  { title: 'Public speaking', entries: [] },
];

export const projects = [
  {
    id: 'forma',
    name: 'Forma',
    label: 'Personal finance',
    summary: 'A quieter way to see where your money goes and decide what comes next.',
    scope: 'Product design · Interaction',
    sections: [
      { title: 'The idea', text: 'Bring balances, recent activity, and monthly spending together so the first screen answers the questions people open a finance app to ask.' },
      { title: 'The interface', text: 'A bold balance card anchors the screen. Clear categories and a simple spending chart make it easy to scan the month before opening individual transactions.' },
    ],
  },
  {
    id: 'goodform',
    name: 'Goodform',
    label: 'Digital workspace',
    summary: 'A home for the small decisions that keep a team’s work moving.',
    scope: 'UX design · Design system',
    sections: [
      { title: 'The idea', text: 'Give a small team one space to see what is moving, what is waiting, and what needs a decision.' },
      { title: 'The interface', text: 'A three-column board makes progress visible. Consistent typography and compact status labels leave most of the space for the work itself.' },
    ],
  },
  {
    id: 'waypoint',
    name: 'Waypoint',
    label: 'Urban mobility',
    summary: 'A city travel companion that puts the next step front and center.',
    scope: 'Interface design · Prototyping',
    sections: [
      { title: 'The idea', text: 'Help a traveler choose a route and stay oriented at each transfer, especially in an unfamiliar part of the city.' },
      { title: 'The interface', text: 'A single route line connects the map to the trip summary. The most immediate instruction stays visible while the rest of the journey can be opened as needed.' },
    ],
  },
];

export const experiments = [
  {
    id: 'signal',
    name: 'Signal',
    label: 'Motion study',
    summary: 'Concentric waves explore how an interface could show that it’s listening.',
    sections: [{ title: 'The study', text: 'Each wave expands and fades at a different time. The offset makes a simple listening state feel continuous.' }],
  },
  {
    id: 'glyph',
    name: 'Glyph Kit',
    label: 'Icon system',
    summary: 'Six symbols with consistent weights, corners, and spacing.',
    sections: [{ title: 'The study', text: 'The set tests whether an icon family can retain its character across solid geometric forms and fine outlines.' }],
  },
  {
    id: 'afterimage',
    name: 'Afterimage',
    label: 'Visual exploration',
    summary: 'A study in layering color, light, and soft edges.',
    sections: [{ title: 'The study', text: 'Three overlapping gradients change color as they cross, creating depth inside a simple rectangular frame.' }],
  },
  {
    id: 'type',
    name: 'Type in Motion',
    label: 'Typography',
    summary: 'One letterform, two positions, and a small shift in perspective.',
    sections: [{ title: 'The study', text: 'A solid letter and its outline move on different planes while keeping their baseline and overall silhouette aligned.' }],
  },
];
