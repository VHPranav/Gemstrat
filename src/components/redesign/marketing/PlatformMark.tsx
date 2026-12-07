import type { Platform } from '@/data/redesign/marketingServices';

const platforms: Record<Platform, string> = {
  Meta: 'M2 22c0-7 4-15 9-15 7 0 11 19 16 19 7 0 2-19-4-19-6 0-11 19-17 19-3 0-4-2-4-4z',
  Google: 'M27 7a13 13 0 1 0 2 15l1-6H17v4h8c-2 6-11 8-16 3-5-5-3-13 3-16 4-2 9-1 12 2z',
  TikTok: 'M15 4h5c0 5 3 8 8 8v5c-3 0-6-1-8-3v9a8 8 0 1 1-8-8v5a3 3 0 1 0 3 3z',
  YouTube: 'M4 8c2-2 22-2 24 0 3 3 3 13 0 16-2 2-22 2-24 0-3-3-3-13 0-16z M13 11l8 5-8 5z',
  LinkedIn: 'M4 4h24v24H4z M10 13v10m0-15v1m6 14V13m0 4c0-5 8-6 8 0v6',
  Instagram: 'M3 10a7 7 0 0 1 7-7h12a7 7 0 0 1 7 7v12a7 7 0 0 1-7 7H10a7 7 0 0 1-7-7z M22 16a6 6 0 1 1-12 0 6 6 0 1 1 12 0z m1-7h1',
  Vimeo: 'M3 12c3-4 8-7 10-4 1 2 2 10 4 12 3-2 7-8 5-9-1-1-2 0-3 0 0-5 8-7 10-3 3 5-9 20-14 20-4 0-5-11-7-14-1-2-2-1-4 0z',
  Adobe: 'M3 4h11L3 29zm15 0h11v25z M16 15l6 14h-6l-2-5h-3z',
};

export function PlatformMark({ name }: { name: Platform }) {
  const path = platforms[name];
  return (
    <span>
      <svg aria-hidden="true" width="31" height="31" viewBox="0 0 32 32">
        <path d={path} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      {name}
    </span>
  );
}
