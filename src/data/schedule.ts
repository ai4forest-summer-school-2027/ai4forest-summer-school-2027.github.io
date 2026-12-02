// Week schedule. Times are 24h "HH:MM" strings, Paris time.
// The timetable on /program/ spans DAY_START to DAY_END; add blocks freely
// and they are placed on the grid by their start and end times.
// Evening programme sits below the grid, so it doesn't stretch the day.

export type Block = {
  start: string;
  end: string;
  title: string;
  speaker?: string;
  note?: string;
  kind?: 'lecture' | 'hands-on' | 'break' | 'social' | 'theme' | 'other';
};

export type Evening = {
  time?: string;
  title: string;
  note?: string;
};

export type Day = {
  weekday: string;
  date: string;
  theme?: string; // shown under the day name
  blocks: Block[];
  evening?: Evening;
};

export const DAY_START = '09:00';
export const DAY_END = '17:30';

const coffee = (start: string, end: string): Block => ({ start, end, title: 'Coffee break', kind: 'break' });
const lunch = (start: string, end: string): Block => ({ start, end, title: 'Lunch', kind: 'break' });

export const schedule: Day[] = [
  {
    weekday: 'Monday',
    date: '10 May',
    blocks: [
      { start: '13:00', end: '15:00', title: 'Arrival and registration', kind: 'other' },
      { start: '15:00', end: '16:00', title: 'Welcome coffee', note: 'Get to know each other', kind: 'social' },
      { start: '16:00', end: '17:30', title: 'One-slide introductions', note: 'Every participant presents themselves on one slide', kind: 'other' },
    ],
    evening: { time: 'from 19:00', title: 'Drinks at a bar', note: 'Optional, after hotel check-in' },
  },
  {
    weekday: 'Tuesday',
    date: '11 May',
    theme: 'Large-scale forest mapping',
    blocks: [
      { start: '09:30', end: '10:30', title: 'Opening talk', speaker: 'To be announced', kind: 'lecture' },
      coffee('10:30', '11:00'),
      { start: '11:00', end: '12:00', title: 'Invited talk', speaker: 'To be announced', kind: 'lecture' },
      lunch('12:00', '13:30'),
      { start: '13:30', end: '17:00', title: 'Large-scale forest mapping', note: 'Theme block', kind: 'theme' },
      coffee('15:00', '15:30'),
    ],
    evening: { time: 'from 17:30', title: 'Poster session', note: 'Everyone shows a simple poster of their work' },
  },
  {
    weekday: 'Wednesday',
    date: '12 May',
    theme: 'Deep learning and foundation models',
    blocks: [
      { start: '09:30', end: '10:30', title: 'Invited talk', speaker: 'To be announced', kind: 'lecture' },
      coffee('10:30', '11:00'),
      { start: '11:00', end: '12:00', title: 'Invited talk', speaker: 'To be announced', kind: 'lecture' },
      lunch('12:00', '13:30'),
      { start: '13:30', end: '17:00', title: 'Deep learning and foundation models', note: 'Theme block', kind: 'theme' },
      coffee('15:00', '15:30'),
    ],
    evening: { title: 'Dinner at a restaurant' },
  },
  {
    weekday: 'Thursday',
    date: '13 May',
    theme: 'High-resolution remote sensing',
    blocks: [
      { start: '09:30', end: '12:00', title: 'High-resolution remote sensing', note: 'Theme block', kind: 'theme' },
      coffee('10:30', '11:00'),
      lunch('12:00', '13:30'),
      { start: '13:30', end: '17:30', title: 'Social event', kind: 'social' },
    ],
    evening: { title: 'Explore the city, or drinks at a bar' },
  },
  {
    weekday: 'Friday',
    date: '14 May',
    blocks: [
      { start: '09:30', end: '10:30', title: 'Invited talk', speaker: 'To be announced', kind: 'lecture' },
      coffee('10:30', '11:00'),
      { start: '11:00', end: '12:30', title: 'Panel discussion', note: 'The future of the field', kind: 'other' },
    ],
  },
];

export function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}
