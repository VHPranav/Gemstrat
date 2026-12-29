'use client';

import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import gsap from 'gsap';
import { clamp01 } from '@/lib/focusTimeline';
import { isLowEndDevice } from '@/lib/device';

// ---------------------------------------------------------------------------
// WordWheel
// The 360° Branding scene: everything a brand covers, set like spokes on a
// wheel that never stops turning, and spins faster as you scroll. The word at
// the arrow is sharp; the rest fall away in tone and focus.
// ---------------------------------------------------------------------------

export interface WordWheelHandle {
  /** `on`: the wheel is on screen. `p`: how far through its turn, 0 → 1 (past 1
   *  it keeps spinning) */
  set: (on: boolean, p: number) => void;
}

const WORDS = [
  'Brand', 'Identity', 'Logo', 'Naming', 'Voice', 'Design', 'Packaging', 'Content',
  'Social', 'Website', 'Campaigns', 'Signage', 'Events', 'Culture', 'Experience',
];
// Twice round the list fills the circle
const SPOKES = [...WORDS, ...WORDS];
const STEP = 360 / SPOKES.length; // degrees between words
const REACH = 4.4; // words shown either side of the arrow

// Degrees a second
const IDLE = 5; // it never stops: about two words every five seconds
const PER_SCREEN = 30; // added for each screen-height a second of scrolling
const FASTEST = 140;

export default function WordWheel({ ref }: { ref: Ref<WordWheelHandle> }) {
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  // What the wheel has turned on its own, and what the scroll has turned it
  const state = useRef({ drift: 0, boost: 0, scrolled: 0, lastY: 0, running: false });

  const frame = useCallback((_time: number, delta: number) => {
    const it = state.current;
    const dt = Math.min(delta, 50) / 1000;
    if (!dt) return;

    // Scrolling speeds it up, and it coasts back down to its idle pace
    const y = window.scrollY;
    const velocity = (y - it.lastY) / window.innerHeight / dt;
    it.lastY = y;
    const target = Math.max(-FASTEST, Math.min(FASTEST, velocity * PER_SCREEN));
    const rate = Math.abs(target) > Math.abs(it.boost) ? 8 : 2.5;
    it.boost += (target - it.boost) * (1 - Math.exp(-rate * dt));
    it.drift += (IDLE + it.boost) * dt;

    const spun = (it.drift + it.scrolled) / STEP;
    const half = SPOKES.length / 2;
    const sharp = isLowEndDevice();
    words.current.forEach((word, i) => {
      if (!word) return;
      // Steps from the arrow: below it positive (still to come)
      const d = ((((i - spun + half) % SPOKES.length) + SPOKES.length) % SPOKES.length) - half;
      const away = Math.abs(d);
      if (away > REACH) {
        word.style.visibility = 'hidden';
        return;
      }
      const tone = 1 - 0.55 * clamp01(away) - 0.4 * clamp01((away - 1) / (REACH - 1));
      // In half pixels, so the blur isn't redrawn on every frame
      const blur = sharp ? 0 : Math.round(Math.min(6, Math.max(0, away - 0.45) * 1.7) * 2) / 2;
      word.style.visibility = 'visible';
      word.style.opacity = tone.toFixed(3);
      word.style.filter = blur ? `blur(${blur}px)` : 'none';
      word.style.transform = `translateY(-50%) rotate(${(d * STEP).toFixed(2)}deg) translateX(var(--radius))`;
    });
  }, []);

  useImperativeHandle(ref, () => ({
    set(on: boolean, p: number) {
      const it = state.current;
      const q = Math.max(0, p);
      // The scroll's own turn: gentle to begin with, quicker towards the end
      it.scrolled = 120 * (0.5 * q + 0.5 * q * q);
      if (on === it.running) return;
      it.running = on;
      if (on) {
        it.lastY = window.scrollY;
        it.boost = 0;
        gsap.ticker.add(frame);
      } else gsap.ticker.remove(frame);
    },
  }), [frame]);

  useEffect(() => {
    const it = state.current;
    return () => {
      it.running = false;
      gsap.ticker.remove(frame);
    };
  }, [frame]);

  return (
    // The hub of the wheel sits off to the left of the arrow, `--radius` away
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden font-archivo-expanded text-[#090909] [--size:clamp(2.4rem,5.6vw,92px)] [--radius:calc(var(--size)*7)] [--left:22%] [--top:34%] lg:[--left:54%] lg:[--top:50%]"
      style={{ fontSize: 'var(--size)' }}
    >
      <span
        className="absolute -translate-y-1/2 leading-none"
        style={{ left: 'calc(var(--left) - 1.25em)', top: 'var(--top)' }}
      >
        →
      </span>
      {SPOKES.map((word, i) => (
        <span
          key={i}
          ref={(el) => {
            words.current[i] = el;
          }}
          className="absolute origin-left whitespace-nowrap leading-none tracking-[-0.035em]"
          style={{ left: 'calc(var(--left) - var(--radius))', top: 'var(--top)', visibility: 'hidden' }}
        >
          {word}
        </span>
      ))}
    </div>
  );
}
