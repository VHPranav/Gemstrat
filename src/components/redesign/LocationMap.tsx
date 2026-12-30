import Link from 'next/link';
import type { CSSProperties } from 'react';
import { regions } from '@/data/redesign/content';
import { grid, worldDots } from '@/data/redesign/worldDots';
import css from './location-map.module.css';
import { WorldCanvas } from './WorldCanvas';
import { project, view } from './worldProjection';

type Region = (typeof regions)[number];

/** A grid cell is this many units across in the drawings below */
const CELL = 10;
const at = (lon: number, lat: number) => ({ x: Math.round((lon - grid.west) / grid.step * CELL), y: Math.round((grid.north - lat) / grid.step * CELL) });
/** The same place as fractions of the whole map's width and height */
const share = (lon: number, lat: number) => ({ x: (lon - grid.west) / grid.step / (grid.cols + .5), y: (grid.north - lat) / grid.step / (grid.rows * grid.row) });

// Each page's city, and the part of the world its close-up shows (centre, and width in degrees)
const places: Record<string, { code: string; lon: number; lat: number; view: [number, number, number] }> = {
  'united-states': { code: 'u', lon: -74, lat: 40.7, view: [-96, 38, 68] },
  canada: { code: 'c', lon: -79.4, lat: 43.7, view: [-96, 56, 92] },
  india: { code: 'i', lon: 72.9, lat: 19.1, view: [80, 22, 46] },
  'middle-east': { code: 'm', lon: 55.3, lat: 25.2, view: [48, 27, 48] },
  africa: { code: 'a', lon: 36.8, lat: -1.3, view: [17, 2, 84] },
};

/** The land and the page's own country, each as one path of square dots */
function dots(code: string, within?: { x: number; y: number; size: number }) {
  let land = '', own = '';
  worldDots.forEach((row, r) => {
    const y = Math.round((r + .5) * CELL * grid.row);
    if (within && (y < within.y || y > within.y + within.size)) return;
    for (let c = 0; c < row.length; c++) {
      const x = c * CELL + (r % 2 ? CELL : CELL / 2);
      if (row[c] === ' ' || (within && (x < within.x || x > within.x + within.size))) continue;
      if (row[c] === code) own += `M${x} ${y}h0`;
      else land += `M${x} ${y}h0`;
    }
  });
  return { land, own };
}

/** The page's city on the world map, with a line arching in from each of the others */
export function LocationHero({ region }: { region: Region }) {
  const place = places[region.slug];
  const here = share(place.lon, place.lat);
  const others = regions.filter(r => r.slug !== region.slug).map(r => ({ ...r, ...places[r.slug], point: share(places[r.slug].lon, places[r.slug].lat) }));
  // Where a city falls once the map is tilted
  const position = (point: { x: number; y: number }) => { const at = project(point.x, point.y); return { left: `${(at.x * 100).toFixed(2)}%`, top: `${(at.y * 100).toFixed(2)}%` }; };
  return <header className={css.hero}>
    <h1>New possibilities. <span>{region.name}.</span></h1>
    <p>{region.intro}</p>
    <div className={css.world}>
      <div className={css.map} style={{ '--at': project(here.x, here.y).x.toFixed(3), aspectRatio: `${view.width} / ${view.height}` } as CSSProperties}>
        <WorldCanvas className={css.canvas} code={place.code} here={here} others={others.map(o => o.point)} />
        {others.map(other => <Link key={other.slug} className={css.other} style={position(other.point)} href={`/locations/${other.slug}`} prefetch={false} aria-label={other.name} title={other.name} />)}
        <span className={css.here} style={position(here)} />
      </div>
    </div>
  </header>;
}

/** The same map drawn in close on the page's region */
export function RegionMap({ region }: { region: Region }) {
  const place = places[region.slug];
  const [lon, lat, span] = place.view;
  const centre = at(lon, lat);
  const size = Math.round(span / grid.step * CELL);
  const box = { x: centre.x - size / 2, y: centre.y - size / 2, size };
  const { land, own } = dots(place.code, box);
  const city = at(place.lon, place.lat);
  const mark = size * .026;
  const degrees = `${Math.abs(place.lat).toFixed(1)}° ${place.lat < 0 ? 'S' : 'N'}, ${Math.abs(place.lon).toFixed(1)}° ${place.lon < 0 ? 'W' : 'E'}`;
  return <figure className={css.close}>
    <svg viewBox={`${box.x} ${box.y} ${size} ${size}`} role="img" aria-label={`Map of ${region.name}, with ${region.city} marked`}>
      {/* Only the surrounding land dies away; the page's country stays solid */}
      <defs>
        <radialGradient id={`fade-${region.slug}`}>
          <stop offset=".36" stopColor="#fff" />
          <stop offset=".66" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".96" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`edge-${region.slug}`} maskUnits="userSpaceOnUse" x={box.x} y={box.y} width={size} height={size}>
          <rect x={box.x} y={box.y} width={size} height={size} fill={`url(#fade-${region.slug})`} />
        </mask>
      </defs>
      <g mask={`url(#edge-${region.slug})`}><path className={css.land} d={land} /></g>
      <path className={css.own} d={own} />
      <rect className={css.city} x={city.x - mark / 2} y={city.y - mark / 2} width={mark} height={mark} strokeWidth={mark * .3} />
    </svg>
    <figcaption><span>{region.name}</span><span>{degrees}</span></figcaption>
  </figure>;
}
