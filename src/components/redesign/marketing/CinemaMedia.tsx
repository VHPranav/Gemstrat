'use client';

import { useEffect, useId, useRef } from 'react';
import type { ScreeningMedia } from '@/data/redesign/marketingServices';
import css from './marketing.module.css';

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };

export function ColdOpenVideo({ source, mobileSource }: { source: string; mobileSource?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    const root = video.closest('main')!;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reducedData = window.matchMedia('(prefers-reduced-data: reduce)');
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    let visible = false;
    let ready = false;

    const sync = () => {
      const slow = connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '');
      if (!ready || !visible || slow || reducedData.matches || preference.matches || document.hidden ||
          root.hasAttribute('data-cinema-paused') || root.hasAttribute('data-preroll')) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) {
        const still = video.parentElement?.querySelector('img');
        if (still?.currentSrc) video.poster = still.currentSrc;
        video.src = mobileSource && window.matchMedia('(max-width: 700px)').matches ? mobileSource : source;
      }
      void video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .4;
      sync();
    }, { threshold: .4 });
    const motion = new MutationObserver(sync);
    const onPlaying = () => video.setAttribute('data-playing', '');
    const onError = () => video.removeAttribute('data-playing');
    const afterLoad = () => {
      timer = window.setTimeout(() => { ready = true; sync(); }, 2200);
    };
    let timer = 0;
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });
    observer.observe(video);
    motion.observe(root, { attributes: true, attributeFilter: ['data-cinema-paused', 'data-preroll'] });
    video.addEventListener('playing', onPlaying);
    video.addEventListener('error', onError);
    preference.addEventListener('change', sync);
    reducedData.addEventListener('change', sync);
    connection?.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      clearTimeout(timer);
      video.pause();
      observer.disconnect();
      motion.disconnect();
      window.removeEventListener('load', afterLoad);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('error', onError);
      preference.removeEventListener('change', sync);
      reducedData.removeEventListener('change', sync);
      connection?.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [source, mobileSource]);

  return <video ref={ref} className={css.coldVideo} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}

const sample = {
  source: '/videos/marketing-reel-sample.mp4',
  poster: '/videos/gemstrat-film-poster.webp',
  captions: '/videos/marketing-reel-sample.vtt',
  description: 'A bird flies against an open sky. The sample has a temporary instrumental soundtrack.',
};

export function ScreeningPlayer({ media = sample, title }: { media?: ScreeningMedia; title: string }) {
  const placeholder = media === sample;
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  return (
    <>
      <button
        ref={trigger}
        className={css.play}
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          const video = player.current!;
          video.src = media.source;
          void video.play().catch(() => {});
        }}
      >
        <span aria-hidden="true">▶</span> {placeholder ? 'Play studio sample' : 'Play campaign film'}
      </button>
      <dialog
        ref={dialog}
        className={css.player}
        aria-labelledby={id}
        onClose={() => {
          const video = player.current;
          video?.pause();
          video?.removeAttribute('src');
          video?.load();
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className={css.playerTop}>
          <h3 id={id}>{placeholder ? 'Studio sample' : title}</h3>
          <form method="dialog"><button type="submit" autoFocus>Close <span aria-hidden="true">×</span></button></form>
        </div>
        <video ref={player} controls playsInline poster={media.poster} preload="none" aria-label={placeholder ? 'Studio sample video' : title}>
          <track kind="captions" label="English" srcLang="en" default src={media.captions} />
        </video>
        <p>{media.description}{placeholder && ' Client campaign footage will replace this sample.'}</p>
      </dialog>
    </>
  );
}
