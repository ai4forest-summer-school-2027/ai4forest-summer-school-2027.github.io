// Invited speakers. Source: notes/speakers.md.
// Empty for now: the Speakers page and the home page show "To be announced" cards.
// Add a speaker once they have confirmed. For a photo, put the image in
// src/assets/speakers/ and import it here, e.g.
//   import ciais from '../assets/speakers/ciais.jpg';
//   { name: '…', affiliation: '…', photo: ciais, url: 'https://…' }
// Photos already downloaded (2026-12-01): ciais.jpg (wcrp-climate.org), gieseke.jpg (wi.uni-muenster.de).

import type { ImageMetadata } from 'astro';

export type Speaker = {
  name: string;
  affiliation: string;
  topic?: string;
  url?: string;
  photo?: ImageMetadata;
};

export const speakers: Speaker[] = [];

// How many "to be announced" cards to show while the list is short.
export const placeholderCount = 4;
