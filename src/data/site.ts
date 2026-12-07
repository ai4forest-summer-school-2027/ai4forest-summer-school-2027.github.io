// Event facts used across the site. Source: notes/event.md.

import ens from '../assets/partners/ens.jpg';
import lsce from '../assets/partners/lsce.jpg';
import tum from '../assets/partners/tum.png';
import muenster from '../assets/partners/muenster.png';
import zib from '../assets/partners/zib.png';

export const site = {
  name: 'AI4Forest Summer School 2027',
  shortName: 'AI4Forest Summer School',
  dates: '10–14 May 2027',
  city: 'Paris',
  country: 'France',
  venue: 'Venue to be announced',
  description:
    'A five-day summer school in Paris on AI and Earth observation for mapping the world’s forests, tree by tree. 10–14 May 2027.',

  applicationFormUrl: 'https://forms.gle/mhH25w1giBDNwyV17',
  deadlineLabel: '17 January 2027, 23:59 Paris time (CET)',
  deadlineShort: '17 January 2027',

  projectUrl: 'https://ai4forest.eu/',

  contactEmail: null as string | null, // to be decided

  // Credit for the banner photo (src/assets/hero-forest.jpg, Unsplash
  // image id photo-1542273917363-3b1817f69a2d). Shown on the home page banner
  // once both fields are filled in.
  heroPhoto: {
    author: null as string | null, // e.g. 'Jane Doe'
    url: null as string | null, // the photo's page, e.g. 'https://unsplash.com/photos/…'
  },
};

// AI4Forest partner institutions, logos and links as on https://ai4forest.eu/.
export const partners = [
  { name: 'École normale supérieure (ENS), Paris', url: 'https://www.ens.psl.eu/', logo: ens },
  { name: 'Laboratoire des Sciences du Climat et de l’Environnement (LSCE)', url: 'https://www.lsce.ipsl.fr/', logo: lsce },
  { name: 'Technical University of Munich (TUM)', url: 'https://www.ls.tum.de/en/ls/home/', logo: tum },
  { name: 'University of Münster', url: 'https://www.uni-muenster.de/en/', logo: muenster },
  { name: 'Zuse Institute Berlin (ZIB)', url: 'https://www.zib.de/', logo: zib },
];

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/program/', label: 'Program' },
  { href: '/speakers/', label: 'Speakers' },
  { href: '/apply/', label: 'Apply' },
  { href: '/practical/', label: 'Practical info' },
];

// Topics from notes/program.md.
export const topics = [
  {
    title: 'Mapping forests and forest change',
    text: 'Detecting forest cover, disturbance and regrowth from satellite time series.',
  },
  {
    title: 'Regional maps at scale',
    text: 'From a study area to all of Europe: building maps that hold up across regions.',
  },
  {
    title: 'Practical applications',
    text: 'How maps are used in forestry and for carbon budgeting.',
  },
  {
    title: 'Tree-level data and maps',
    text: 'Individual trees and tree species from very high resolution imagery and LiDAR.',
  },
  {
    title: 'Methods',
    text: 'Deep learning for Earth observation: architectures, loss functions and evaluation.',
  },
  {
    title: 'Efficient pipelines',
    text: 'Data loading and processing pipelines that scale to continental maps.',
  },
];
