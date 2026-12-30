'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import type Lenis from 'lenis';
import { onScrollFrame } from '@/lib/scrollFrame';
import { usePerfLite } from '@/lib/usePerfLite';
import css from './filmReel.module.css';

/** How long the wheel or finger has to be still before a frame settles */
const PAUSE = 160;
/** Room the fixed header takes at the top */
const HEADER = 88;

/** The stack of film frames. The page glides, and once it is let go it settles on
 *  whichever frame is nearest: past halfway goes on, short of it goes back. Each
 *  picture drifts inside its frame, which grows to full size mid-screen */
export function FilmReel({ children }: { children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const lite = usePerfLite();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frames = [...list.current!.children] as HTMLElement[];
    const drift = onScrollFrame(() => {
      const height = window.innerHeight;
      // Read them all, then write, so the page is only measured once
      const boxes = frames.map((frame) => frame.getBoundingClientRect());
      boxes.forEach((box, i) => {
        const at = Math.max(-1, Math.min(1, (box.top + box.height / 2 - height / 2) / height));
        frames[i].style.setProperty('--at', at.toFixed(4));
        frames[i].style.setProperty('--away', Math.abs(at).toFixed(4));
      });
    });

    // The other marketing pages scroll natively; this one glides, as the home page does
    let lenis: Lenis | undefined;
    let stopped = false;
    const raf = (time: number) => lenis?.raf(time * 1000);
    if (!lite) {
      void import('lenis').then(({ default: Smooth }) => {
        if (stopped) return;
        lenis = new Smooth({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), wheelMultiplier: 0.95 });
        gsap.ticker.add(raf, false, true);
      });
    }

    let timer = 0;
    let holding = false;
    let wheeled = 0;
    const settle = () => {
      if (holding) return;
      const height = window.innerHeight;
      // Where the page sits with each frame in the middle of the screen
      const rests = frames.map((frame) => {
        const box = frame.getBoundingClientRect();
        return window.scrollY + box.top + box.height / 2 - height / 2;
      });
      // Where a glide is taking it, which is ahead of where it is. Otherwise where
      // it is now: the glide's own record can lag after a jump by another means
      const gliding = lenis?.isScrolling === 'smooth';
      const y = gliding ? lenis!.targetScroll : window.scrollY;
      // The first stop keeps the heading whole, just under the header, where the
      // screen is tall enough for it and the frame together
      const heading = list.current!.closest('section')!.querySelector('h2')!;
      const headed = window.scrollY + heading.getBoundingClientRect().top - HEADER;
      const first = frames[0].getBoundingClientRect();
      if (window.scrollY + first.bottom - headed <= height) rests[0] = headed;
      // Only around the stack, so the rest of the page scrolls freely
      if (y < rests[0] - height * 0.45 || y > rests[rests.length - 1] + height * 0.45) return;
      const to = rests.reduce((best, rest) => (Math.abs(rest - y) < Math.abs(best - y) ? rest : best));
      if (Math.abs(to - y) < 2) return;
      if (lenis) {
        if (!gliding) lenis.scrollTo(y, { immediate: true });
        lenis.scrollTo(to, { duration: 0.9, easing: (t) => 1 - (1 - t) ** 3 });
      } else window.scrollTo({ top: to, behavior: 'smooth' });
    };
    const wait = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, PAUSE);
    };
    const onWheel = () => {
      wheeled = performance.now();
      wait();
    };
    // Touch momentum, the scrollbar and the keys. Just after the wheel, these are
    // only its glide, which the wheel's own wait already covers
    const onScroll = () => {
      if (performance.now() - wheeled > 600) wait();
    };
    const onHold = () => {
      holding = true;
      window.clearTimeout(timer);
    };
    const onRelease = () => {
      holding = false;
      wait();
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchstart', onHold, { passive: true });
    window.addEventListener('touchend', onRelease, { passive: true });
    window.addEventListener('touchcancel', onRelease, { passive: true });

    return () => {
      stopped = true;
      drift();
      window.clearTimeout(timer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchstart', onHold);
      window.removeEventListener('touchend', onRelease);
      window.removeEventListener('touchcancel', onRelease);
      gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, [lite]);

  return <ul ref={list} className={css.reel} role="list">{children}</ul>;
}
