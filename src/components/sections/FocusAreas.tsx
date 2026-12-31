'use client';

import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { onScrollFrame } from '@/lib/scrollFrame';
import { setWordStyle } from '@/lib/wordStyle';
import { FOCUS_PINNED, focusAt, focusWipe, ramp } from '@/lib/focusTimeline';
import { drawHorizonWipe } from '@/components/redesign/horizonWipe';
import type { FocusMotion } from '@/components/ui/FocusZ';
import WordWheel, { type WordWheelHandle } from '@/components/ui/WordWheel';

const FocusZ = dynamic(() => import('@/components/ui/FocusZ'), { ssr: false });

// ---------------------------------------------------------------------------
// FocusAreas
// The five focus areas on one pinned stage: title and quote on the left (below
// on phones), the 3D Z on the right, changing with each area (see FocusZ and
// lib/focusTimeline). For 360° Branding the Z fades away and a wheel of words
// (WordWheel) takes its place. After the last, a pixel wipe (the one the
// service pages use) gives way to the section below. It overlaps the last screen of the panel before it and
// only shows once pinned, so that panel's Z carries straight on into this one.
// ---------------------------------------------------------------------------

const FOCUS_ITEMS = [
  {
    quote: '“ Align goals, operations and systems into one clear blueprint for future-ready growth.”',
    titleLines: ['Enterprise', 'Architecture &', 'Mapping'],
  },
  {
    quote: '“ Integrate intelligence and streamline outcomes with AI and automation solutions, from AI workflow automation to predictive analytics.”',
    titleLines: ['AI &', 'Automation'],
  },
  {
    quote: '“ Distinctive brand systems, from identity to voice, built to evolve as the business grows.”',
    titleLines: ['360°', 'Branding'],
  },
  {
    quote: '“ Digital marketing, websites and apps designed to deliver exceptional results.”',
    titleLines: ['Neo Marketing &', 'Digital'],
  },
  {
    quote: '“ Bold campaigns and brand identities that capture attention and move markets.”',
    titleLines: ['Advertising'],
  },
];

const reducedQuery = '(prefers-reduced-motion: reduce)';
const subscribeReduced = (cb: () => void) => {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener('change', cb);
  return () => query.removeEventListener('change', cb);
};
const readReduced = () => window.matchMedia(reducedQuery).matches;
const serverReduced = () => false;

const WHEEL = 2; // the area shown as the wheel

const titleClass =
  'font-archivo-expanded text-[clamp(2.3rem,4.8vw,76px)] font-normal leading-[1.02] tracking-[-0.035em] m-0';
const quoteClass =
  'font-archivo text-[clamp(1rem,1.5vw,21px)] leading-[1.5] tracking-[-0.015em] font-normal m-0 max-w-[34ch]';

export default function FocusAreas() {
  const reduced = useSyncExternalStore(subscribeReduced, readReduced, serverReduced);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const motion = useRef<FocusMotion>({ s: 0, active: false });
  const zRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const wheel = useRef<WordWheelHandle>(null);
  const wipeRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;
    const canvas = wipeRef.current;
    const context = canvas?.getContext('2d');
    return onScrollFrame(() => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const s = -rect.top / vh;
      const pinned = rect.top <= 1;
      motion.current = { s: Math.max(0, s), active: pinned && rect.bottom > 0 };
      // The wipe clips this stage away from the bottom, uncovering the section
      // pinned underneath. Lite mode skips it and simply scrolls on
      const w = document.documentElement.dataset.perf === 'lite' ? 0 : focusWipe(s);
      stage.style.visibility = pinned && w < 1 ? '' : 'hidden';
      const wiping = w > 0 && w < 1 && rect.bottom > 0;
      stage.style.clipPath = wiping && canvas && context
        ? drawHorizonWipe(canvas, context, stage.clientWidth, stage.clientHeight, w, 'GEMSTRAT')
        : '';
      if (canvas) canvas.style.visibility = wiping ? 'visible' : 'hidden';

      const { q } = focusAt(s);
      // After AI & Automation the Z fades out and the wheel fades in; they swap
      // back for the next area
      const shown = ramp(q, WHEEL - 0.04, WHEEL + 0.08) * (1 - ramp(q, WHEEL + 0.93, WHEEL + 1.04));
      const gone = ramp(q, WHEEL - 0.14, WHEEL) * (1 - ramp(q, WHEEL + 0.98, WHEEL + 1.1));
      if (zRef.current) zRef.current.style.opacity = String(1 - gone);
      if (wheelRef.current) {
        wheelRef.current.style.opacity = String(shown);
        wheelRef.current.style.visibility = shown > 0 ? 'visible' : 'hidden';
      }
      wheel.current?.set(shown > 0, (q - WHEEL - 0.05) / 0.87);
      itemRefs.current.forEach((item, i) => {
        if (!item) return;
        const t = q - i;
        const out = i === FOCUS_ITEMS.length - 1 ? 0 : ramp(t, 0.84, 0.99);
        const words = item.querySelectorAll<HTMLElement>('[data-word]');
        words.forEach((word, w) => {
          const at = 0.04 + (w / words.length) * 0.14;
          const shown = ramp(t, at, at + 0.1);
          const v = shown * (1 - out);
          setWordStyle(word, v, (1 - v) * 14, (1 - shown) * 18 - out * 14);
        });
      });
    });
  }, [reduced]);

  if (reduced) {
    return (
      <section id="focus-areas" className="relative w-full bg-white px-6 sm:px-12 lg:px-20 py-24 space-y-24">
        {FOCUS_ITEMS.map((item) => (
          <div key={item.quote} className="space-y-6">
            <h2 className={`${titleClass} text-[#090909]`}>{item.titleLines.join(' ')}</h2>
            <p className={`${quoteClass} text-[#090909]/75`}>{item.quote}</p>
          </div>
        ))}
      </section>
    );
  }

  const words = (line: string) =>
    line.split(' ').map((word, i) => (
      <span key={i} data-word className="inline-block mr-[0.26em] opacity-0">
        {word}
      </span>
    ));

  return (
    <section
      ref={sectionRef}
      id="focus-areas"
      aria-label="Focus areas"
      className="relative z-[35] w-full pointer-events-none"
      style={{ height: `${(FOCUS_PINNED + 1) * 100}vh`, marginTop: '-100svh' }}
    >
      <div ref={stageRef} className="sticky top-0 h-[100svh] w-full overflow-hidden bg-white" style={{ visibility: 'hidden' }}>
        <div ref={zRef} className="absolute inset-0">
          <FocusZ motion={motion} className="absolute inset-0" />
        </div>
        <div ref={wheelRef} className="absolute inset-0" style={{ opacity: 0, visibility: 'hidden' }}>
          <WordWheel ref={wheel} />
        </div>
        {FOCUS_ITEMS.map((item, idx) => (
          <div
            key={item.quote}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className="absolute left-6 right-6 bottom-[8svh] sm:left-12 lg:left-20 lg:right-auto lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:w-[40%]"
          >
            <h2 className={`${titleClass} text-[#090909]`}>
              {item.titleLines.map((line) => (
                <span key={line} className="block">
                  {words(line)}
                </span>
              ))}
            </h2>
            <p className={`${quoteClass} mt-5 lg:mt-8 text-[#090909]/75`}>{words(item.quote)}</p>
          </div>
        ))}
      </div>
      {/* The wipe's loose letters, outside the stage so they aren't clipped */}
      <canvas
        ref={wipeRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 h-[100svh] w-full"
        style={{ visibility: 'hidden' }}
      />
    </section>
  );
}
