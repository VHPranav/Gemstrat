import type { Technology } from '@/data/redesign/digitalProducts';

// Single-colour versions of the technology identifiers, drawn on the same grid.
const marks: Record<Technology, { path: string; color: string }> = {
  PostgreSQL: { color: '#336791', path: 'M9 20c-4-2-6-9-4-13 2-4 7-4 11-2 3-2 9-2 11 2 2 5-1 11-4 14l4-1c1 3-4 4-6 3 0 4-1 6-4 6-2 0-2-4-2-8-3 3-7 3-8 1z M16 5c-2 3-3 8-2 12m7-11c2 4 1 9-1 13m-8-8h1m7 0h1' },
  'Node.js': { color: '#368348', path: 'M16 3 28 10v13l-12 7-12-7V10z M9 12v9c0 2 4 2 4 0v-9m4 8c1 2 6 2 6-1 0-3-6-1-6-5 0-2 4-3 6-1' },
  Azure: { color: '#0878c4', path: 'M12 4h8L9 24H2zm9 3 9 21H12l9-5-5-4' },
  Docker: { color: '#087db1', path: 'M3 17h20c1-3 3-4 5-4l-1 3h3c-1 3-3 4-5 4-3 6-8 8-14 8-5 0-8-4-8-11z M6 17v-4h4v4m0 0v-4h4v4m0 0v-4h4v4m0 0v-4h4v4m-12-4V9h4v4m0 0V9h4v4m0 0V5h4v8' },
  Python: { color: '#3274a5', path: 'M12 12v-5c0-3 10-4 12 0v8h-9c-3 0-4 2-4 4v2H7c-4 0-6-9-2-9h13m2 8v5c0 3-10 4-12 0v-4m8 0h11c4 0 4-9 0-9h-3m-8-5h1m2 18h1' },
  GraphQL: { color: '#ad287c', path: 'M16 3 27 10v13l-11 6L5 23V10zM16 3 5 23h22z M14 3a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M25 23a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M3 23a2 2 0 1 0 4 0 2 2 0 1 0-4 0' },
  'Next.js': { color: '#0b0b0b', path: 'M27 25a14 14 0 1 0-3 3m-14-6V10l13 15m-2-15v9' },
  React: { color: '#007f9e', path: 'M30 16c0 3-6 5-14 5S2 19 2 16s6-5 14-5 14 2 14 5z M23 28c-3 1-8-3-12-10S6 5 9 4s8 3 12 10 5 13 2 14z M9 28c-3-1-2-7 2-14S20 3 23 4s2 7-2 14-9 11-12 10z M15.5 16h1' },
  TypeScript: { color: '#245d9f', path: 'M4 4h24v24H4z M7 14h10m-5 0v10m8-2c2 3 7 2 6-1-1-2-6-2-6-5 0-2 4-3 6-1' },
  Shopify: { color: '#497424', path: 'M6 9 25 6l3 20-22 4-3-2z M11 11V8c0-6 8-7 8-1m-2 1c0-5 5-6 6-1m-9 16c2 2 5 0 4-2-1-2-4-1-4-4 0-2 3-3 5-2' },
  WordPress: { color: '#176889', path: 'M30 16a14 14 0 1 1-28 0 14 14 0 1 1 28 0z M7 10h7m2 0h7 M9 10l5 14 4-10 4 10 4-13' },
  Figma: { color: '#a1388a', path: 'M16 3H11a4.5 4.5 0 0 0 0 9h5zm0 0h5a4.5 4.5 0 0 1 0 9h-5zm0 9h-5a4.5 4.5 0 0 0 0 9h5zm0 9h-5a4.5 4.5 0 1 0 5 4.5z M25.5 16.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0z' },
  Swift: { color: '#bb402e', path: 'M28 26c-3-2-5-3-8-2-6 3-12 0-17-5 5 2 9 2 13 0C10 15 7 11 4 7l12 8C12 10 10 7 9 4l13 11c2-3 2-6 0-10 7 5 6 12 4 16z' },
  Kotlin: { color: '#7741a5', path: 'M4 4h24L4 28z M16 16l12 12H4z M4 19 19 4' },
  Flutter: { color: '#087fba', path: 'M20 3h9L10 22l-5-5z M20 14h9L17 26l-5-5z M17 26l5 4h8l-8-8z' },
  Firebase: { color: '#aa4e15', path: 'M4 25 8 3l6 12m-7 6L17 6l3 6M4 25l20-16 4 16-12 5z' },
};

export function TechnologyMark({ name }: { name: Technology }) {
  const { path } = marks[name];

  return (
    <svg width="38" height="38" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function technologyColor(name: Technology) {
  return marks[name].color;
}
