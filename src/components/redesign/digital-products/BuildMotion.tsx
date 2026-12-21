'use client';

import { useEffect, useId, useRef } from 'react';
import { onScrollFrame } from '@/lib/scrollFrame';
import { HANDOFF_PAGE, isHandoffPending } from '@/lib/handoff';
import css from './digital-products.module.css';

type Point = { x: number; y: number };
type Stop = { at: number; length: number };

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function distanceAlongLine(stops: Stop[], at: number) {
  const index = stops.findIndex((stop) => stop.at >= at);
  if (index === -1) return stops.at(-1)!.length;
  if (index === 0) return 0;

  const before = stops[index - 1];
  const after = stops[index];
  return before.length + (after.length - before.length) * clamp((at - before.at) / (after.at - before.at));
}

export function BuildMotion() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const gradientRef = useRef<SVGLinearGradientElement>(null);
  const colors = useId();

  useEffect(() => {
    const svg = svgRef.current!;
    const path = pathRef.current!;
    const track = trackRef.current!;
    const gradient = gradientRef.current!;
    const stops = [...gradient.children];
    const root = svg.closest('main')!;
    const hero = root.querySelector<HTMLElement>('header')!;
    const heroCopy = hero.querySelector<HTMLElement>('[data-hero-copy]')!;
    const heroDiagram = hero.querySelector<Element>('[data-hero-diagram] svg') ?? hero.querySelector<Element>('[data-hero-diagram]')!;
    const rail = root.querySelector<HTMLElement>('[data-line-rail]')!;
    const process = root.querySelector<HTMLElement>('[data-process]')!;
    const nodes = [...process.querySelectorAll<HTMLElement>('[data-line-node]')];
    const closing = root.querySelector<HTMLElement>('[data-line-end]')!;
    const wordBlock = root.querySelector<HTMLElement>('[data-statement]')!;
    const words = [...wordBlock.children];
    const stats = root.querySelector<HTMLElement>('[data-stats]')!;
    const counters = [...stats.querySelectorAll<HTMLElement>('[data-count]')];
    const buildDiagram = root.querySelector<HTMLElement>('[data-build-diagram]');
    const hasBuildImages = !!buildDiagram?.querySelector('img[data-panel]');
    const buildItems = [...root.querySelectorAll<HTMLElement>('[data-build-item]')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 620px)');
    let marks: Stop[] = [];
    let wordStart = 0;
    let wordEnd = 0;
    let statsStart = 0;
    let statsEnd = 0;
    let boundaries: number[] = [];
    let revealed = words.length;
    let active = 0;
    let dirty = true;

    const measure = () => {
      const base = root.getBoundingClientRect();
      const position = (element: Element) => {
        const box = element.getBoundingClientRect();
        return { x: box.left - base.left, y: box.top - base.top, width: box.width, height: box.height };
      };
      const art = position(heroDiagram);
      const copy = position(heroCopy);
      const railLeft = position(rail).x;
      const processBox = position(process);
      const mark = position(closing);
      const heroEnd = position(hero).height;
      const closingTop = position(closing.closest('section')!).y;
      const desktop = !compact.matches;
      const x = railLeft - (desktop ? Math.min(30, railLeft * .5) : 12);
      const y = mark.y;
      const first = position(nodes[0]);
      const row = first.y + first.height / 2;
      const far = processBox.x + processBox.width + (railLeft - x);
      const returnY = processBox.y + processBox.height - 9;
      const start = { x: art.x + art.width * 40 / 560, y: art.y + art.height };
      const join = Math.max(start.y + 22, copy.y + copy.height + 22);
      const points: Point[] = [start, { x: start.x, y: join }, { x, y: join }];

      if (desktop) {
        points.push(
          { x, y: row - 14 }, { x: x + 14, y: row }, { x: far - 14, y: row },
          { x: far, y: row + 14 }, { x: far, y: returnY - 14 }, { x: far - 14, y: returnY },
          { x: x + 14, y: returnY }, { x, y: returnY + 14 },
        );
      }

      points.push({ x, y: y - 20 }, { x: x + 20, y }, { x: mark.x, y });
      let length = 0;
      const timeline: Stop[] = [];
      points.forEach((point, index) => {
        const previous = points[index - 1];
        if (previous) length += Math.hypot(point.x - previous.x, point.y - previous.y);
        // Spread the two horizontal process runs over scroll distance so they
        // draw across the row instead of appearing all at once.
        const horizontal = previous && previous.y === point.y;
        const delay = horizontal ? Math.min(130, Math.abs(point.x - previous.x) / 6) : 0;
        const previousStop = index > 0 ? timeline[index - 1].at : point.y;
        const at = Math.max(point.y, previousStop + (previous ? 1 : 0)) + delay;
        timeline.push({ at, length });
      });
      marks = timeline;

      const d = points.map(({ x, y }, index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ');
      svg.setAttribute('viewBox', `0 0 ${base.width} ${base.height}`);
      gradient.setAttribute('y2', String(base.height));
      stops.slice(1, 3).forEach((stop) => stop.setAttribute('offset', String(heroEnd / base.height)));
      stops.slice(3).forEach((stop) => stop.setAttribute('offset', String(closingTop / base.height)));
      path.setAttribute('d', d);
      track.setAttribute('d', d);

      const statement = position(wordBlock);
      wordStart = statement.y;
      wordEnd = statement.y + Math.min(statement.height + 110, window.innerHeight * .53);
      const statsTop = position(stats).y;
      statsStart = statsTop - window.innerHeight * .07;
      statsEnd = statsTop + window.innerHeight * .22;
      const centers = buildItems.map((item) => {
        const { y, height } = position(item);
        return y + height / 2;
      });
      boundaries = centers.slice(1).map((center, index) => (center + centers[index]) / 2);
      dirty = false;
    };

    const update = () => {
      if (dirty) measure();

      const scroll = -root.getBoundingClientRect().top;
      const viewport = window.innerHeight;
      const reader = scroll + viewport * .74;
      const motion = !reduce.matches;
      const lineReader = scroll + Math.min(viewport * .74, marks[0].at + scroll * .35);
      const progress = motion ? distanceAlongLine(marks, lineReader) / marks.at(-1)!.length : 1;
      path.style.strokeDashoffset = String(1 - progress);

      const visible = motion ? Math.round(words.length * clamp((reader - wordStart) / (wordEnd - wordStart))) : words.length;
      for (let i = Math.min(revealed, visible); i < Math.max(revealed, visible); i++) {
        words[i].toggleAttribute('data-pending', i >= visible);
      }
      revealed = visible;

      const countProgress = motion ? clamp((reader - statsStart) / (statsEnd - statsStart)) : 1;
      for (const counter of counters) {
        const value = String(Math.round(Number(counter.dataset.count) * countProgress)).padStart(2, '0');
        if (counter.textContent !== value) counter.textContent = value;
      }

      // On compact screens the image panel occupies the upper
      // part of the viewport, leaving the reading area below it.
      const readingPoint = scroll + viewport * (hasBuildImages && compact.matches ? .72 : .53);
      const next = boundaries.filter((boundary) => readingPoint >= boundary).length;
      if (buildDiagram && active !== next) {
        buildDiagram.dataset.active = String(next);
        buildItems[active].removeAttribute('data-current');
        buildItems[next].setAttribute('data-current', '');
        active = next;
      }
    };

    const reflow = () => {
      dirty = true;
      update();
    };
    const handoff = requestAnimationFrame(() => {
      if (isHandoffPending()) window.dispatchEvent(new Event(HANDOFF_PAGE));
    });
    buildItems[0]?.setAttribute('data-current', '');
    const observer = new ResizeObserver(reflow);
    [root, heroDiagram, heroCopy, wordBlock, process, ...buildItems].forEach((element) => observer.observe(element));
    reduce.addEventListener('change', update);
    compact.addEventListener('change', reflow);
    window.addEventListener('resize', reflow);
    const unsubscribe = onScrollFrame(update);

    return () => {
      cancelAnimationFrame(handoff);
      unsubscribe();
      observer.disconnect();
      reduce.removeEventListener('change', update);
      compact.removeEventListener('change', reflow);
      window.removeEventListener('resize', reflow);
    };
  }, []);

  return (
    <svg ref={svgRef} className={css.line} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient ref={gradientRef} id={colors} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0">
          <stop offset="0" stopColor="#f4f4f4" />
          <stop stopColor="#f4f4f4" />
          <stop stopColor="#474747" />
          <stop stopColor="#474747" />
          <stop stopColor="#f4f4f4" />
        </linearGradient>
      </defs>
      <path ref={trackRef} className={css.lineTrack} stroke={`url(#${colors})`} />
      <path ref={pathRef} className={css.lineInk} stroke={`url(#${colors})`} pathLength="1" />
    </svg>
  );
}
