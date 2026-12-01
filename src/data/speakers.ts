// Invited speakers. Source: notes/speakers.md.
// Add a speaker once they have confirmed. For a photo, put the image in
// src/assets/speakers/ and import it here, e.g.
//   import ciais from '../assets/speakers/ciais.jpg';
//   { name: '…', affiliation: '…', photo: ciais, url: 'https://…' }

import type { ImageMetadata } from 'astro';

// Photos: Ciais from wcrp-climate.org, Gieseke from wi.uni-muenster.de (downloaded 2026-12-01).
import ciais from '../assets/speakers/ciais.jpg';
import gieseke from '../assets/speakers/gieseke.jpg';

export type Speaker = {
  name: string;
  affiliation: string;
  topic?: string;
  url?: string;
  photo?: ImageMetadata;
};

export const speakers: Speaker[] = [
  {
    name: 'Philippe Ciais',
    affiliation: 'LSCE, Université Paris-Saclay',
    photo: ciais,
  },
  {
    name: 'Fabian Gieseke',
    affiliation: 'University of Münster',
    photo: gieseke,
  },
];

// How many "to be announced" cards to show while the list is short.
export const placeholderCount = 4;
