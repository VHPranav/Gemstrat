'use client';

import { useEffect, useRef } from 'react';
import { grid, worldDots } from '@/data/redesign/worldDots';
import { clamp, ease, isLite, isStill } from './serviceMotion';
import { apart, project, squash, view } from './worldProjection';

/** A city's place on the flat map, as fractions of its width and height */
export type Point = { x: number; y: number };

type Dot = { x: number; y: number; size: number; d: number; a: number };

/**
 * The dotted world, lying back in perspective: the page's own country lit, and
 * a line rising off the map from each of the other cities, with light running
 * along it into this one. White on black only.
 */
export function WorldCanvas({ code, here, others, className }: { code: string; here: Point; others: Point[]; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify([code, here, others]);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const [mine, city, sources] = JSON.parse(key) as [string, Point, Point[]];
    const still = isStill() || isLite();

    let w = 0, h = 0, unit = 0, frame = 0, start = 0;
    let land: Dot[] = [];
    let arcs: { x: number; y: number; scale: number }[][] = [];
    const landLayer = document.createElement('canvas');
    const ownLayer = document.createElement('canvas');

    /** How strongly a dot shows: it dies away towards every side of the map */
    const edge = (x: number, y: number) => ease(clamp((Math.min(x, w - x) / w - .05) / .33)) * clamp((y / h - .19) / .24) * clamp((.98 - y / h) / .36);

    // A square lying on the map, so it looks flattened
    const tile = (target: CanvasRenderingContext2D, dot: { x: number; y: number }, size: number) => {
      const height = Math.max(1, size * squash);
      target.fillRect(dot.x - size / 2, dot.y - height / 2, size, height);
    };

    const build = () => {
      // Always drawn at double size, so the rows of dots stay even
      w = Math.round(canvas.clientWidth * 2);
      h = Math.round(canvas.clientHeight * 2);
      if (!w || !h) return;
      canvas.width = landLayer.width = ownLayer.width = w;
      canvas.height = landLayer.height = ownLayer.height = h;
      // One column of dots, in the middle of the map
      unit = w / view.width / (grid.cols + .5);

      const centre = project(city.x, city.y);
      const own: Dot[] = [];
      land = [];
      worldDots.forEach((row, r) => {
        const fy = (r + .5) / grid.rows;
        for (let c = 0; c < row.length; c++) {
          if (row[c] === ' ') continue;
          const at = project((c + .5 + (r % 2) * .5) / (grid.cols + .5), fy);
          const x = at.x * w, y = at.y * h;
          const isMine = row[c] === mine;
          // The page's own country keeps most of its light wherever it falls
          const a = isMine ? .6 + .4 * edge(x, y) : edge(x, y);
          (isMine ? own : land).push({ x, y, a, size: unit * at.scale, d: Math.hypot(x - centre.x * w, y - centre.y * h) });
        }
      });
      land.sort((a, b) => a.d - b.d);

      const base = landLayer.getContext('2d')!;
      base.fillStyle = '#fff';
      land.forEach(dot => { base.globalAlpha = dot.a; tile(base, dot, dot.size * .42); });

      // The country is drawn once, with a soft light round it
      const lit = ownLayer.getContext('2d')!;
      lit.fillStyle = '#fff';
      lit.shadowColor = 'rgba(255,255,255,.45)';
      lit.shadowBlur = unit * 1.7;
      own.forEach(dot => { lit.globalAlpha = dot.a; tile(lit, dot, dot.size * .74); });

      // Each line stands up off the map, highest half way, and higher the further it comes
      arcs = sources.map(source => {
        const lift = apart(source, city) * .3;
        return Array.from({ length: 97 }, (_, i) => {
          const t = i / 96;
          const at = project(source.x + (city.x - source.x) * t, source.y + (city.y - source.y) * t, 4 * lift * t * (1 - t));
          return { x: at.x * w, y: at.y * h, scale: at.scale };
        });
      });
    };

    /** The stretch of a line between two points of the way along it (0 to 1) */
    const stretch = (points: (typeof arcs)[number], from: number, to: number, width: number, strength: number, tail = 0) => {
      const i = Math.floor(clamp(from) * 96), j = Math.ceil(clamp(to) * 96);
      if (j - i < 1) return;
      const fade = context.createLinearGradient(points[i].x, points[i].y, points[j].x, points[j].y);
      fade.addColorStop(0, `rgba(255,255,255,${tail})`);
      fade.addColorStop(1, `rgba(255,255,255,${strength})`);
      context.strokeStyle = fade;
      context.lineWidth = width;
      context.beginPath();
      context.moveTo(points[i].x, points[i].y);
      for (let k = i + 1; k <= j; k++) context.lineTo(points[k].x, points[k].y);
      context.stroke();
    };

    const draw = (time: number) => {
      if (!w) return;
      const t = still ? 100 : (time - start) / 1000;
      context.clearRect(0, 0, w, h);
      context.fillStyle = '#fff';

      // The land spreads out from the city as the page opens
      if (t < 1.5) {
        const reach = ease(t / 1.5) * w * 1.1;
        for (const dot of land) { if (dot.d > reach) break; context.globalAlpha = dot.a; tile(context, dot, dot.size * .42); }
        context.globalAlpha = 1;
      } else context.drawImage(landLayer, 0, 0);

      context.globalAlpha = clamp((t - .4) / .8);
      context.drawImage(ownLayer, 0, 0);
      context.globalAlpha = 1;

      const thin = unit * .26;
      arcs.forEach((points, i) => {
        const drawn = ease(clamp((t - 1 - i * .22) / 1.4));
        if (drawn <= 0) return;
        stretch(points, 0, drawn, thin, .9, .3);
        if (still) return;
        // A light runs along the line and into the city
        const head = ((t - 2.4 - i * .7) % 3.2) / 2.2;
        if (head <= 0 || head >= 1.2) return;
        stretch(points, head - .2, head, thin * 2.4, 1);
        if (head < 1) {
          const at = points[Math.round(head * 96)], size = unit * .8 * at.scale;
          context.shadowColor = '#fff';
          context.shadowBlur = unit * 2;
          context.fillRect(at.x - size / 2, at.y - size / 2, size, size);
          context.shadowBlur = 0;
        }
      });
    };

    let visible = false;
    const tick = (time: number) => {
      if (!start) start = time;
      draw(time);
      frame = visible && !still ? requestAnimationFrame(tick) : 0;
    };
    const run = () => { if (!frame) frame = requestAnimationFrame(tick); };

    const resized = new ResizeObserver(() => { build(); if (still) draw(0); else run(); });
    resized.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) run(); });
    seen.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      seen.disconnect();
    };
  }, [key]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
