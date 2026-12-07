'use client';

import { useEffect, useRef } from 'react';
import { onScrollFrame } from '@/lib/scrollFrame';
import { HANDOFF_PAGE, isHandoffPending } from '@/lib/handoff';
import { setWordStyle } from '@/lib/wordStyle';
import css from './marketing.module.css';

const introKey = 'gemstrat-now-showing';
let presented = false;

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function formatClock(steps: number) {
  return `00:${String(Math.floor(steps / 24)).padStart(2, '0')}:${String(steps % 24).padStart(2, '0')}`;
}

export function CinemaMotion() {
  const intro = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const introDialog = intro.current!;
    const root = introDialog.closest('main')!;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 700px)');
    const cameraClock = root.querySelector<HTMLElement>('[data-camera-clock]');
    const opportunity = root.querySelector<HTMLElement>('[data-opportunity]')!;
    const strip = root.querySelector<HTMLElement>('[data-film-strip]')!;
    const shots = [...strip.querySelectorAll<HTMLElement>('[data-film-shot]')];
    const nav = [...strip.querySelectorAll<HTMLElement>('[data-scene-link]')];
    const cut = strip.querySelector<HTMLElement>('[data-slate-cut]')!;
    const signature = root.querySelector<HTMLElement>('[data-signature]')!;
    const credits = root.querySelector<HTMLElement>('[data-credits]')!;
    // Act I statement words, and a fixed scattered order for them to dissolve in
    // (the same idea as the home page statement)
    const statement = [...opportunity.querySelectorAll<HTMLElement>('[data-statement-word]')];
    const scatter = statement.map((_, i) => ({ i, k: Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1 }))
      .sort((a, b) => a.k - b.k)
      .reduce<number[]>((rank, { i }, order) => { rank[i] = order; return rank; }, []);
    const screens = [...root.querySelectorAll<HTMLElement>('[data-screen-value]')];
    const feed = [...signature.querySelectorAll<HTMLElement>('[data-feed-value]')];
    const feedNumber = new Intl.NumberFormat('en');
    let currentShot = -1;
    let introTimer = 0;

    const motionOn = () => !preference.matches;
    const clearIntro = () => {
      clearTimeout(introTimer);
      root.removeAttribute('data-preroll');
    };

    const update = () => {
      const height = window.innerHeight;
      const motion = motionOn();
      const box = root.getBoundingClientRect();
      const actOneBox = opportunity.getBoundingClientRect();
      const stripBox = strip.getBoundingClientRect();
      const signatureBox = signature.getBoundingClientRect();
      const creditsBox = credits.getBoundingClientRect();
      const screensBoxes = screens.map((element) => element.closest('[data-screening]')!.getBoundingClientRect());
      const stageProgress = (b: DOMRect) => clamp(-b.top / Math.max(1, b.height - height));

      const time = formatClock(motion ? Math.round(clamp(-box.top / Math.max(1, box.height - height)) * 24 * 36) : 0);
      if (motion && cameraClock && cameraClock.textContent !== time) cameraClock.textContent = time;

      const act = stageProgress(actOneBox);
      const last = Math.max(1, statement.length - 1);
      statement.forEach((word, i) => {
        if (!motion) { setWordStyle(word, 1, 0, 0); return; }
        // Already in place when you arrive; held for a read, then each word
        // drifts up and blurs away in its scattered turn, as on the home page
        const r = scatter[i] / last;
        const dissolve = clamp((act - (.34 + r * .44)) / .14);
        setWordStyle(word, 1 - dissolve, dissolve * 10, -dissolve * 16);
      });

      const shotProgress = stageProgress(stripBox) * (shots.length - 1);
      const fraction = shotProgress % 1;
      const move = clamp((fraction - .63) / .32);
      const transition = move * move * (3 - 2 * move);
      const position = Math.floor(shotProgress) + transition;
      strip.style.setProperty('--film-travel', `${-position * 100}%`);
      cut.style.opacity = String(Math.sin(transition * Math.PI) * .44);
      const nextShot = motion && !mobile.matches ? Math.round(position) : -1;
      if (nextShot !== currentShot) {
        nav[currentShot]?.removeAttribute('aria-current');
        nav[nextShot]?.setAttribute('aria-current', 'step');
        currentShot = nextShot;
      }

      const signatureProgress = motion ? stageProgress(signatureBox) : 1;
      signature.style.setProperty('--reveal', String(clamp(signatureProgress * 1.65)));
      signature.style.setProperty('--feed-travel', `${-Math.min(2, signatureProgress * 2) * 100}%`);
      signature.style.setProperty('--focus', `${(1 - clamp(signatureProgress * 1.65)) * 9}px`);
      for (const counter of feed) {
        const number = feedNumber.format(Math.round(Number(counter.dataset.feedValue) * (.2 + signatureProgress * .8)));
        if (counter.textContent !== number) counter.textContent = number;
      }

      screens.forEach((counter, i) => {
        const amount = motion ? clamp((height * .80 - screensBoxes[i].top) / (height * .55)) : 1;
        const number = (Number(counter.dataset.screenValue) * amount).toFixed(Number(counter.dataset.digits ?? 0));
        if (counter.textContent !== number) counter.textContent = number;
      });

      const roll = motion ? stageProgress(creditsBox) : 1;
      credits.style.setProperty('--roll', `${(1 - roll * 2.65) * 64}%`);
      credits.style.setProperty('--credits-on', String(1 - clamp((roll - .48) / .29)));
      credits.style.setProperty('--project-on', String(clamp((roll - .62) / .23)));
    };

    const launch = requestAnimationFrame(() => {
      if (isHandoffPending()) window.dispatchEvent(new Event(HANDOFF_PAGE));
      if (preference.matches || presented) return;
      try {
        if (sessionStorage.getItem(introKey)) return;
        sessionStorage.setItem(introKey, '1');
      } catch { /* The in-memory flag covers navigation if storage is unavailable. */ }
      presented = true;
      root.setAttribute('data-preroll', '');
      introDialog.showModal();
      introTimer = window.setTimeout(() => introDialog.close(), 1320);
    });

    const navigate = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLElement>('[data-scene-link]');
      if (!link || !motionOn() || mobile.matches) return;
      event.preventDefault();
      const top = strip.getBoundingClientRect().top + window.scrollY;
      const distance = strip.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + distance * Number(link.dataset.sceneLink) / (shots.length - 1), behavior: 'instant' });
    };
    const changed = () => {
      if (preference.matches && introDialog.open) introDialog.close();
      update();
    };

    // Text intros: each block plays once, the first time it is seen. While the
    // "presents" card is up, the opening text waits for it to close.
    const textBlocks = [...root.querySelectorAll<HTMLElement>('[data-text-in]')];
    const pending = new Set<HTMLElement>();
    const play = (block: HTMLElement) => {
      if (root.hasAttribute('data-preroll')) pending.add(block);
      else block.setAttribute('data-in', '');
    };
    const textObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        play(entry.target as HTMLElement);
        textObserver.unobserve(entry.target);
      }
    }, { threshold: .2 });
    textBlocks.forEach((block) => textObserver.observe(block));
    const prerollObserver = new MutationObserver(() => {
      if (root.hasAttribute('data-preroll')) return;
      pending.forEach((block) => block.setAttribute('data-in', ''));
      pending.clear();
    });
    prerollObserver.observe(root, { attributes: true, attributeFilter: ['data-preroll'] });

    root.setAttribute('data-cinema-ready', '');
    const unsubscribe = onScrollFrame(update);
    strip.addEventListener('click', navigate);
    introDialog.addEventListener('close', clearIntro);
    preference.addEventListener('change', changed);
    mobile.addEventListener('change', update);

    return () => {
      cancelAnimationFrame(launch);
      clearIntro();
      unsubscribe();
      textObserver.disconnect();
      prerollObserver.disconnect();
      strip.removeEventListener('click', navigate);
      introDialog.removeEventListener('close', clearIntro);
      preference.removeEventListener('change', changed);
      mobile.removeEventListener('change', update);
    };
  }, []);

  return (
    <>
      <dialog className={css.intro} ref={intro} aria-label="GEMSTRAT presents" data-cinema-intro>
        <p>GEMSTRAT <span>presents</span></p>
        <form method="dialog"><button type="submit" autoFocus>Skip intro <span aria-hidden="true">→</span></button></form>
      </dialog>
    </>
  );
}
