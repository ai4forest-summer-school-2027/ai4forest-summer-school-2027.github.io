// Week schedule. Times are 24h "HH:MM" strings, Paris time.
// The timetable on /program/ spans DAY_START to DAY_END; add blocks freely
// and they are placed on the grid by their start and end times.

export type Block = {
  start: string;
  end: string;
  title: string;
  speaker?: string;
  kind?: 'lecture' | 'hands-on' | 'break' | 'social' | 'other';
};

export type Day = {
  weekday: string;
  date: string;
  blocks: Block[];
};

export const DAY_START = '09:00';
export const DAY_END = '17:00';

export const schedule: Day[] = [
  { weekday: 'Monday', date: '10 May', blocks: [{ start: '09:00', end: '17:00', title: 'temp blocker' }] },
  { weekday: 'Tuesday', date: '11 May', blocks: [{ start: '09:00', end: '17:00', title: 'temp blocker' }] },
  { weekday: 'Wednesday', date: '12 May', blocks: [{ start: '09:00', end: '17:00', title: 'temp blocker' }] },
  { weekday: 'Thursday', date: '13 May', blocks: [{ start: '09:00', end: '17:00', title: 'temp blocker' }] },
  { weekday: 'Friday', date: '14 May', blocks: [{ start: '09:00', end: '17:00', title: 'temp blocker' }] },
];

export function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}
