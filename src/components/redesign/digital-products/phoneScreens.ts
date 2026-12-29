import type { Tile } from './screenPage';

// App Development's screens, each laid out flat on a 190 × 380 phone

export const PHONE = { w: 190, h: 380, r: 30 };
const each = (count: number, make: (i: number) => Tile[]) => Array.from({ length: count }, (_, i) => make(i)).flat();

const HOME: Tile[] = [
  [16, 40, 90, 14, 'ink'],
  [16, 62, 56, 6, 'text'],
  [146, 38, 28, 28, 'soft', 14],
  [16, 80, 158, 96, 'image', 14],
  ...each(3, (i) => {
    const y = 188 + i * 46;
    return [[16, y, 158, 38, 'soft', 10], [26, y + 9, 20, 20, 'ink', 6], [56, y + 11, 74, 6, 'text'], [56, y + 23, 48, 5, 'text']];
  }),
  [16, 330, 158, 30, 'soft', 15],
  ...each(4, (i) => [[36 + i * 34, 339, 12, 12, i ? 'text' : 'ink', 4]]),
];

export const STATS: Tile[] = [
  [16, 36, 26, 26, 'soft', 13],
  [54, 43, 74, 12, 'ink'],
  [16, 78, 158, 124, 'soft', 14],
  ...each(6, (i) => {
    const h = [34, 52, 44, 70, 60, 90][i];
    return [[30 + i * 23, 190 - h, 13, h, i === 5 ? 'ink' : 'text']];
  }),
  ...each(2, (i) => {
    const x = 16 + i * 84;
    return [[x, 214, 74, 60, 'soft', 10], [x + 10, 226, 32, 15, 'ink'], [x + 10, 254, 48, 5, 'text']];
  }),
  [16, 290, 158, 6, 'text'],
  [16, 302, 110, 6, 'text'],
  [16, 320, 158, 34, 'button', 17],
];

const ANDROID: Tile[] = [
  [12, 34, 166, 36, 'soft', 8],
  [22, 47, 12, 10, 'ink', 2],
  [42, 48, 72, 8, 'ink'],
  [16, 80, 46, 19, 'button', 9],
  [68, 80, 46, 19, 'soft', 9],
  [120, 80, 46, 19, 'soft', 9],
  ...each(5, (i) => {
    const y = 114 + i * 40;
    return [[16, y, 28, 28, i === 0 ? 'ink' : 'soft', 14], [54, y + 6, 96, 7, 'text'], [54, y + 19, 62, 5, 'text']];
  }),
  [130, 302, 44, 44, 'ink', 14],
  ...each(3, (i) => [[40 + i * 50, 350, 10, 10, 'text', 5]]),
];

export const SHARED: Tile[] = [
  [16, 42, 100, 14, 'ink'],
  ...each(4, (i) => {
    const x = 16 + (i % 2) * 83;
    const y = 72 + Math.floor(i / 2) * 88;
    return [[x, y, 75, 76, 'soft', 14], [x + 11, y + 12, 24, 24, 'ink', 8], [x + 11, y + 49, 46, 6, 'text'], [x + 11, y + 61, 30, 5, 'text']];
  }),
  [16, 250, 158, 62, 'image', 14],
  [16, 324, 158, 34, 'button', 17],
];

const WEB: Tile[] = [
  [16, 36, 158, 22, 'soft', 11],
  [27, 43, 8, 8, 'text', 4],
  [43, 45, 84, 5, 'text'],
  [16, 72, 92, 13, 'ink'],
  ...each(2, (i) => {
    const x = 16 + i * 82;
    return [[x, 98, 76, 54, 'soft', 10], [x + 10, 109, 34, 14, 'ink'], [x + 10, 135, 46, 5, 'text']];
  }),
  ...each(5, (i) => {
    const y = 166 + i * 34;
    return [[16, y, 158, 26, 'soft', 7], [26, y + 10, 72, 6, 'text'], [128, y + 7, 36, 12, i % 2 ? 'soft' : 'ink', 6]];
  }),
  [16, 340, 158, 22, 'button', 11],
];

const UPKEEP: Tile[] = [
  [16, 40, 104, 14, 'ink'],
  [16, 62, 62, 6, 'text'],
  [16, 82, 158, 92, 'soft', 14],
  ...each(10, (i) => {
    const h = [28, 33, 30, 40, 37, 46, 43, 54, 50, 62][i];
    return [[28 + i * 14, 162 - h, 8, h, i === 9 ? 'ink' : 'text']];
  }),
  ...each(4, (i) => {
    const y = 186 + i * 32;
    return [[16, y, 158, 25, 'soft', 8], [24, y + 5, 15, 15, 'tick', 4], [50, y + 10, [86, 70, 96, 62][i], 6, 'text']];
  }),
  [16, 322, 158, 34, 'button', 17],
];

/** One per item, in the order the data lists them */
export const APP_SCREENS: Tile[][] = [HOME, ANDROID, SHARED, WEB, UPKEEP];

/** The right-hand side of a phone's depth, from its face to its back */
export function flank(w: number, h: number, r: number, dx: number, dy: number) {
  const k = r * 0.293;
  return `M ${w - k} ${k} l ${dx} ${dy} A ${r} ${r} 0 0 1 ${w + dx} ${r + dy} V ${h - r + dy} A ${r} ${r} 0 0 1 ${w - k + dx} ${h - k + dy} l ${-dx} ${-dy} A ${r} ${r} 0 0 0 ${w} ${h - r} V ${r} A ${r} ${r} 0 0 0 ${w - k} ${k} Z`;
}
