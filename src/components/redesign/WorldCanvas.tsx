'use client';

import { useEffect, useRef } from 'react';
import { grid, worldDots } from '@/data/redesign/worldDots';
import { clamp, ease, isLite, isStill } from './serviceMotion';

/** A city's place on the map, as fractions of its width and height */
export type Point = { x: number; y: number };

/**
 * The dotted world: the page's own country lit, a line arching in from each of
 * the other cities with light running along it, a ripple spreading from the
 * city, and the dots under the pointer swelling. White on black only.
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
    let land: { x: number; y: number; d: number }[] = [];
    let arcs: Point[][] = [];
    const landLayer = document.createElement('canvas');
    const ownLayer = document.createElement('canvas');
    const pointer = { x: -1e4, y: -1e4 };

    // Whole pixels, so every dot comes out the same
    const square = (target: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      const s = Math.max(1, Math.round(size));
      target.fillRect(Math.round(x - s / 2), Math.round(y - s / 2), s, s);
    };

    const build = () => {
      // Always drawn at double size, so the rows of dots stay evenly spaced
      w = Math.round(canvas.clientWidth * 2);
      h = Math.round(canvas.clientHeight * 2);
      if (!w || !h) return;
      canvas.width = landLayer.width = ownLayer.width = w;
      canvas.height = landLayer.height = ownLayer.height = h;
      unit = w / (grid.cols + .5);

      const cx = city.x * w, cy = city.y * h;
      const own: Point[] = [];
      land = [];
      worldDots.forEach((row, r) => {
        const y = (r + .5) * unit * grid.row;
        for (let c = 0; c < row.length; c++) {
          if (row[c] === ' ') continue;
          const x = (c + .5 + (r % 2) * .5) * unit;
          if (row[c] === mine) own.push({ x, y });
          else land.push({ x, y, d: Math.hypot(x - cx, y - cy) });
        }
      });
      land.sort((a, b) => a.d - b.d);

      const base = landLayer.getContext('2d')!;
      base.fillStyle = '#fff';
      land.forEach(dot => square(base, dot.x, dot.y, unit * .36));

      // The country is drawn once, with a soft light round it
      const lit = ownLayer.getContext('2d')!;
      lit.fillStyle = '#fff';
      lit.shadowColor = 'rgba(255,255,255,.45)';
      lit.shadowBlur = unit * 1.7;
      own.forEach(dot => square(lit, dot.x, dot.y, unit * .66));

      arcs = sources.map(source => {
        const a = { x: source.x * w, y: source.y * h };
        const lift = Math.max(w * .012, Math.hypot(cx - a.x, cy - a.y) * .5);
        const mid = { x: (a.x + cx) / 2, y: Math.max(h * -.02, (a.y + cy) / 2 - lift) };
        return Array.from({ length: 97 }, (_, i) => {
          const t = i / 96, u = 1 - t;
          return { x: u * u * a.x + 2 * u * t * mid.x + t * t * cx, y: u * u * a.y + 2 * u * t * mid.y + t * t * cy };
        });
      });
    };

    /** The stretch of a line between two points of the way along it (0 to 1) */
    const stretch = (points: Point[], from: number, to: number, width: number, strength: number) => {
      const i = Math.floor(clamp(from) * 96), j = Math.ceil(clamp(to) * 96);
      if (j - i < 1) return;
      const fade = context.createLinearGradient(points[i].x, points[i].y, points[j].x, points[j].y);
      fade.addColorStop(0, 'rgba(255,255,255,0)');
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
        for (const dot of land) { if (dot.d > reach) break; square(context, dot.x, dot.y, unit * .36); }
      } else context.drawImage(landLayer, 0, 0);

      // Then a ripple leaves the city every few seconds
      if (!still && t > 2) {
        const life = ((t - 2) % 4.5) / 2.6;
        if (life < 1) {
          const radius = life * w * .26, band = w * .035;
          for (const dot of land) {
            if (dot.d > radius + band) break;
            const near = 1 - Math.abs(dot.d - radius) / band;
            if (near > 0) square(context, dot.x, dot.y, unit * (.36 + .28 * near * (1 - life)));
          }
        }
      }

      // Dots swell under the pointer
      const radius = unit * 11;
      for (const dot of land) {
        const dx = dot.x - pointer.x, dy = dot.y - pointer.y;
        if (Math.abs(dx) > radius || Math.abs(dy) > radius) continue;
        const near = 1 - Math.hypot(dx, dy) / radius;
        if (near > 0) square(context, dot.x, dot.y, unit * (.36 + .5 * near));
      }

      context.globalAlpha = clamp((t - .4) / .8);
      context.drawImage(ownLayer, 0, 0);
      context.globalAlpha = 1;

      const thin = unit * .24;
      arcs.forEach((points, i) => {
        const drawn = ease(clamp((t - 1 - i * .22) / 1.4));
        if (drawn <= 0) return;
        stretch(points, 0, drawn, thin, .85);
        if (still) return;
        // A light runs along the line and into the city
        const head = ((t - 2.4 - i * .7) % 3.2) / 2.2;
        if (head <= 0 || head >= 1.2) return;
        stretch(points, head - .2, head, thin * 2.4, 1);
        if (head < 1) {
          const at = points[Math.round(head * 96)];
          context.shadowColor = '#fff';
          context.shadowBlur = unit * 2;
          square(context, at.x, at.y, unit * .8);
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
    const move = (event: PointerEvent) => {
      if (still || event.pointerType === 'touch') return;
      const box = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - box.left) * w / box.width;
      pointer.y = (event.clientY - box.top) * h / box.height;
    };
    window.addEventListener('pointermove', move, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      seen.disconnect();
      window.removeEventListener('pointermove', move);
    };
  }, [key]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
