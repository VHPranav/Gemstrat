'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { onScrollFrame } from '@/lib/scrollFrame';
import { setWordStyle } from '@/lib/wordStyle';


const FOCUS_ITEMS = [
  {
    quote: '“ Align goals, operations, and systems for future-ready growth,”',
    titleLines: ['Enterprise', 'Architecture &', 'Mapping'],
    image: '/images/focus-areas/enterprise-architecture-line.webp',
    alt: 'Enterprise Architecture & Mapping',
  },
  {
    quote: '“ Integrate intelligence, streamline outcomes across the business.”',
    titleLines: ['AI &', 'Automation'],
    image: '/images/focus-areas/ai-automation-line.webp',
    alt: 'AI & Automation',
  },
  {
    quote: '“ Craft distinctive brand systems that evolve with your business.”',
    titleLines: ['360°', 'Branding'],
    image: '/images/focus-areas/branding-line.webp',
    alt: '360° Branding',
  },
  {
    quote: '“ Websites, apps and digital-first marketing designed to deliver results.”',
    titleLines: ['Neo Marketing &', 'Digital'],
    image: '/images/focus-areas/neo-marketing-digital-line.webp',
    alt: 'Neo Marketing & Digital',
  },
  {
    quote: '“ Build identities and campaigns that move markets.”',
    titleLines: ['Advertising'],
    image: '/images/focus-areas/advertising-line.webp',
    alt: 'Advertising',
  },
];

const CLARITY_HEADLINE_LINES = [
  ['Clarity,'],
  ['execution,'],
  ['momentum'],
];

const CLARITY_BODY = "Businesses come to Gemstrat when they're ready to move past complexity, stagnation, or uncertainty. We specialize in turning challenges into momentum.";

const CLARITY_BODY_WORDS = CLARITY_BODY.split(' ');

const CLARITY_ALL_WORDS = [
  ...CLARITY_HEADLINE_LINES.flat(),
  ...CLARITY_BODY_WORDS,
];

// 24 pseudo-random unique ranks to interleave headline and body blur-out timings
const CLARITY_RANDOM_ORDER = [
  8, 18, 1, 13, 5, 21, 0, 15, 9, 23, 3, 11, 2, 17, 7, 20, 4, 14, 10, 22, 6, 12, 16, 19,
];

const HORIZONTAL_CARDS = [
  {
    number: '1.',
    titleLine1: 'Clarity in',
    titleLine2: 'complexity',
    image: '/images/home-approach/clarity-roadmap.webp',
    alt: 'Clarity in complexity',
    description: 'We decode tangled operations and markets into clear roadmaps.',
  },
  {
    number: '2.',
    titleLine1: 'Scalable',
    titleLine2: 'execution',
    image: '/images/home-approach/scalable-execution.webp',
    alt: 'Scalable execution',
    description: 'Every framework we build is tied to practical action.',
  },
  {
    number: '3.',
    titleLine1: 'Momentum',
    titleLine2: 'at every stage',
    image: '/images/home-approach/momentum-stages.webp',
    alt: 'Momentum at every stage',
    description: 'Early-stage founder or multinational — we deliver solutions that create traction.',
  },
];

export default function AboutIntro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textTrackRef = useRef<HTMLDivElement>(null);

  const rightItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leftQuoteRefs = useRef<(HTMLDivElement | null)[]>([]);
  // One slot per focus item, created up front (not during render)
  const focusWordRefs = useRef<(HTMLSpanElement | null)[][]>(FOCUS_ITEMS.map(() => []));

  const clarityTrackRef = useRef<HTMLDivElement>(null);
  const clarityStickyRef = useRef<HTMLDivElement>(null);
  const clarityTextWrapRef = useRef<HTMLDivElement>(null);
  const clarityWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const cardDescWordRefs = useRef<(HTMLSpanElement | null)[][]>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      focusWordRefs.current.forEach((words) => {
        words?.forEach((w) => {
          if (w) {
            w.style.opacity = '1';
            w.style.filter = 'none';
            w.style.transform = 'none';
          }
        });
      });
      clarityWordRefs.current.forEach((w) => {
        if (w) {
          w.style.opacity = '1';
          w.style.filter = 'none';
          w.style.transform = 'none';
        }
      });
      if (horizontalTrackRef.current) {
        horizontalTrackRef.current.style.opacity = '1';
        horizontalTrackRef.current.style.transform = 'none';
      }
      cardDescWordRefs.current.forEach((words) => {
        words?.forEach((w) => {
          if (w) {
            w.style.opacity = '1';
            w.style.filter = 'none';
            w.style.transform = 'none';
          }
        });
      });
      if (clarityStickyRef.current) {
        clarityStickyRef.current.style.backgroundColor = '#ffffff';
      }
      return;
    }

    const updateScroll = () => {
      const viewportH = window.innerHeight;
      const viewportW = window.innerWidth;

      // -----------------------------------------------------------------------
      // PHASE 1: ALL DOM READS (one layout calculation, no style writes yet)
      // -----------------------------------------------------------------------
      const sectionRect = sectionRef.current?.getBoundingClientRect();
      const clarityRect = clarityTrackRef.current?.getBoundingClientRect();

      // If the user has not reached AboutIntro yet (far above) or is past Clarity (far below), early return
      if (sectionRect && sectionRect.top > viewportH * 1.5) return;
      if (clarityRect && clarityRect.bottom < -viewportH * 1.5) return;

      // Snapshot all focus-item rects in a single pass
      const itemRects = rightItemRefs.current.map(el => el?.getBoundingClientRect() ?? null);

      // -----------------------------------------------------------------------
      // PHASE 2: COMPUTE (pure math, no DOM access)
      // -----------------------------------------------------------------------

      // -----------------------------------------------------------------------
      // PHASE 3: ALL DOM WRITES (style mutations happen only here)
      // -----------------------------------------------------------------------

      // ----------------------------------------------------
      // 1. Pinned Focus Areas scroll
      // ----------------------------------------------------
      if (sectionRect) {
        const rect = sectionRect;
        const totalScrollable = rect.height - viewportH;

        if (totalScrollable > 0) {
          const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);

          if (textTrackRef.current) {
            const trackW = textTrackRef.current.scrollWidth;
            const startX = viewportW + 60;
            const rightMargin = Math.max(viewportW * 0.05, 48);
            const endX = viewportW - trackW - rightMargin;
            const totalDistance = startX - endX;

            const textProgress = Math.min(progress / 0.86, 1);
            const currentTranslate = startX - textProgress * totalDistance;
            textTrackRef.current.style.transform = `translate3d(${currentTranslate.toFixed(1)}px, 0, 0)`;
          }
        }
      }

      // ----------------------------------------------------
      // 2. Dynamic In-Place Word-by-Word Blur-In for Left Quotes
      // Uses pre-snapshotted rects — no getBoundingClientRect here
      // ----------------------------------------------------
      rightItemRefs.current.forEach((itemEl, idx) => {
        if (!itemEl) return;
        const rect = itemRects[idx];
        if (!rect) return;
        const quoteEl = leftQuoteRefs.current[idx];
        const words = focusWordRefs.current[idx] || [];
        const totalWords = words.length;

        // Enter window: as the corresponding right content scrolls into view
        const enterStart = viewportH * 0.88;
        const enterEnd = viewportH * 0.38;

        // Exit window: as the right content finishes and scrolls above
        const exitStart = -rect.height * 0.12;
        const exitEnd = -rect.height * 0.65;

        if (rect.top > enterStart) {
          // Below eye-level: fully hidden
          if (quoteEl) {
            quoteEl.style.opacity = '0';
            quoteEl.style.pointerEvents = 'none';
          }
          words.forEach((span) => {
            if (span) {
              setWordStyle(span, 0, 14, 10);
            }
          });
        } else if (rect.top <= enterStart && rect.top > enterEnd) {
          // Entering phase: Left text blurs in word-by-word right there in place!
          if (quoteEl) {
            quoteEl.style.opacity = '1';
            quoteEl.style.filter = 'none';
            quoteEl.style.transform = 'none';
            quoteEl.style.pointerEvents = 'auto';
          }
          const pEnter = Math.min(Math.max((enterStart - rect.top) / (enterStart - enterEnd), 0), 1);

          words.forEach((span, wIdx) => {
            if (!span) return;
            const wStart = (wIdx / (totalWords || 1)) * 0.72;
            const wEnd = Math.min(wStart + 0.28, 1);
            const wProgress = Math.min(Math.max((pEnter - wStart) / (wEnd - wStart), 0), 1);

            const opacity = wProgress;
            const blur = (1 - wProgress) * 14;
            const translateY = (1 - wProgress) * 10;

            setWordStyle(span, opacity, blur, translateY);
          });
        } else if (rect.top <= enterEnd && rect.top > exitStart) {
          // Fully active phase: 100% visible and crisp
          if (quoteEl) {
            quoteEl.style.opacity = '1';
            quoteEl.style.filter = 'none';
            quoteEl.style.transform = 'none';
            quoteEl.style.pointerEvents = 'auto';
          }
          words.forEach((span) => {
            if (span) {
              setWordStyle(span, 1, 0, 0);
            }
          });
        } else if (rect.top <= exitStart && rect.top > exitEnd) {
          // Exiting phase: Blurs out upwards in place as next item arrives
          const pExit = Math.min(Math.max((exitStart - rect.top) / (exitStart - exitEnd), 0), 1);
          const opacity = 1 - pExit;
          const blur = pExit * 14;
          const translateY = -pExit * 10;

          if (quoteEl) {
            quoteEl.style.opacity = opacity.toFixed(3);
            quoteEl.style.filter = blur > 0.05 ? `blur(${blur.toFixed(1)}px)` : 'none';
            quoteEl.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
            quoteEl.style.pointerEvents = opacity > 0.1 ? 'auto' : 'none';
          }
        } else {
          // Above eye-level: fully hidden
          if (quoteEl) {
            quoteEl.style.opacity = '0';
            quoteEl.style.pointerEvents = 'none';
          }
        }
      });

      // ----------------------------------------------------
      // 4. Clarity text reveal followed by the horizontal three-card sequence.
      if (clarityTrackRef.current && clarityRect) {
        const rect = clarityRect;
        const totalScrollable = rect.height - viewportH;

        if (totalScrollable > 0) {
          const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
          // 80vh for the intro and 544vh for the existing card sequence.
          const INTRO_END = 80 / 624;

          if (progress < INTRO_END) {
            const introP = progress / INTRO_END;

            // Seamless screen-wide crossfade from white (#ffffff) to black (#090909)
            // across the entire 100vw x 100vh pinned sticky canvas
            if (clarityStickyRef.current) {
              const fadeWindow = 0.16; // from introP 0.00 to 0.16
              if (introP <= 0) {
                clarityStickyRef.current.style.backgroundColor = '#ffffff';
              } else if (introP >= fadeWindow) {
                clarityStickyRef.current.style.backgroundColor = '#090909';
              } else {
                const ft = introP / fadeWindow;
                const ease = ft * ft * (3 - 2 * ft);
                const channel = Math.round(255 - ease * (255 - 9));
                clarityStickyRef.current.style.backgroundColor = `rgb(${channel}, ${channel}, ${channel})`;
              }
            }

            // Keep the text container itself visible; individual words below
            // control their own hidden -> fade-in state during the intro.
            if (clarityTextWrapRef.current) {
              clarityTextWrapRef.current.style.opacity = '1';
              clarityTextWrapRef.current.style.pointerEvents = 'none';
            }

            // Headline blurs up in the top-left,
            // then the paragraph blurs up in the bottom-right (word by word).
            {
              const headlineCount = CLARITY_HEADLINE_LINES.flat().length;
              const bodyCount = CLARITY_BODY_WORDS.length;
              const phases = [
                { from: 0, count: headlineCount, start: 0.16, end: 0.48 },
                { from: headlineCount, count: bodyCount, start: 0.34, end: 0.76 },
              ];

              phases.forEach(({ from, count, start, end }) => {
                const phaseP = Math.min(Math.max((introP - start) / (end - start), 0), 1);
                const windowSize = 0.45;
                for (let i = 0; i < count; i++) {
                  const span = clarityWordRefs.current[from + i];
                  if (!span) continue;
                  const wordStart = (i / Math.max(count - 1, 1)) * (1 - windowSize);
                  const wordP = Math.min(Math.max((phaseP - wordStart) / windowSize, 0), 1);
                  const blur = (1 - wordP) * 16;
                  setWordStyle(span, wordP, blur, ((1 - wordP) * 18));
                }
              });
            }
          } else {
            const oldP = Math.min(Math.max((progress - INTRO_END) / (1 - INTRO_END), 0), 1);

            // Background theme: stays black through the headline/paragraph and the
            // first two horizontal cards, then crosses to white exactly as Card 3
            // ("Momentum at every stage") arrives — matching hStart/hEnd/pHoriz
            // thresholds used by Phase 2 below (card 2->3 transition = pHoriz 0.60-0.80)
            const hStart = 0.19;
            const hEnd = 0.95;
            if (clarityStickyRef.current) {
              const colorStart = hStart + 0.6 * (hEnd - hStart);
              const colorEnd = hStart + 0.8 * (hEnd - hStart);
              const ct = Math.min(Math.max((oldP - colorStart) / (colorEnd - colorStart), 0), 1);
              const channel = Math.round(9 + ct * (255 - 9));
              clarityStickyRef.current.style.backgroundColor = `rgb(${channel}, ${channel}, ${channel})`;
            }

            // Phase 1: Words blur out randomly between oldP 0.02 and 0.18
            const totalWords = CLARITY_ALL_WORDS.length;
            const startBuffer = 0.02;
            const endBuffer = 0.18;
            const windowSize = 0.05;
            const activeRange = endBuffer - startBuffer - windowSize;

            clarityWordRefs.current.forEach((span, index) => {
              if (!span) return;
              const rank = CLARITY_RANDOM_ORDER[index] ?? index;
              const wordStart = startBuffer + (rank / (totalWords - 1 || 1)) * activeRange;
              const wordEnd = wordStart + windowSize;

              // Word progress: 0 (fully sharp & visible) -> 1 (fully blurred out)
              const wordP = Math.min(Math.max((oldP - wordStart) / (wordEnd - wordStart), 0), 1);

              const opacity = 1 - wordP;
              const blur = wordP * 16;
              const translateY = -wordP * 10;

              setWordStyle(span, opacity, blur, translateY);
            });

            // Container (headline + paragraph) fades out completely once words are gone
            if (clarityTextWrapRef.current) {
              clarityTextWrapRef.current.style.opacity = oldP >= 0.2 ? '0' : '1';
              clarityTextWrapRef.current.style.pointerEvents = 'none';
            }

            // Phase 2: Horizontal Scroll Track across 3 cards
            if (horizontalTrackRef.current) {
              if (oldP < hStart) {
                // Before words fade out: parked offscreen to the right
                horizontalTrackRef.current.style.opacity = '0';
                horizontalTrackRef.current.style.transform = `translate3d(${viewportW}px, 0, 0)`;
                horizontalTrackRef.current.style.pointerEvents = 'none';
                cardDescWordRefs.current.forEach((words) => {
                  words?.forEach((span) => {
                    if (span) {
                      setWordStyle(span, 0, 12, 14);
                    }
                  });
                });
              } else {
                const pHoriz = Math.min(Math.max((oldP - hStart) / (hEnd - hStart), 0), 1);
                const opacity = Math.min(pHoriz / 0.04, 1);

                // Calculate translation across 3 cards with smooth dwell per card
                let targetXOffset = 1.0; // in units of viewportW
                if (pHoriz <= 0.16) {
                  // Card 1 enters from right (1.0 -> 0.0)
                  const t = pHoriz / 0.16;
                  const ease = 1 - Math.pow(1 - t, 2.2);
                  targetXOffset = 1.0 - ease * 1.0;
                } else if (pHoriz <= 0.28) {
                  // Card 1 dwells centered
                  targetXOffset = 0.0;
                } else if (pHoriz <= 0.48) {
                  // Smooth transition: Card 1 -> Card 2 (0.0 -> -1.0)
                  const t = (pHoriz - 0.28) / (0.48 - 0.28);
                  const ease = t * t * (3 - 2 * t);
                  targetXOffset = 0.0 - ease * 1.0;
                } else if (pHoriz <= 0.60) {
                  // Card 2 dwells centered
                  targetXOffset = -1.0;
                } else if (pHoriz <= 0.80) {
                  // Smooth transition: Card 2 -> Card 3 (-1.0 -> -2.0)
                  const t = (pHoriz - 0.60) / (0.80 - 0.60);
                  const ease = t * t * (3 - 2 * t);
                  targetXOffset = -1.0 - ease * 1.0;
                } else {
                  // Card 3 dwells centered
                  targetXOffset = -2.0;
                }

                const currentX = targetXOffset * rect.width;
                horizontalTrackRef.current.style.opacity = opacity.toFixed(3);
                horizontalTrackRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;
                horizontalTrackRef.current.style.pointerEvents = 'none';

                // Blur-in-up animation for horizontal card descriptions
                const cardDwellRanges = [
                  { enterStart: 0.02, enterEnd: 0.16 }, // Card 1
                  { enterStart: 0.32, enterEnd: 0.46 }, // Card 2
                  { enterStart: 0.64, enterEnd: 0.78 }, // Card 3
                ];

                cardDwellRanges.forEach((range, cIdx) => {
                  const words = cardDescWordRefs.current[cIdx] || [];
                  const totalWords = words.length;
                  const pCard = Math.min(Math.max((pHoriz - range.enterStart) / (range.enterEnd - range.enterStart), 0), 1);

                  words.forEach((span, wIdx) => {
                    if (!span) return;
                    const wStart = (wIdx / (totalWords || 1)) * 0.65;
                    const wEnd = Math.min(wStart + 0.35, 1);
                    const wProgress = Math.min(Math.max((pCard - wStart) / (wEnd - wStart), 0), 1);

                    const op = wProgress;
                    const blur = (1 - wProgress) * 12;
                    const translateY = (1 - wProgress) * 14;

                    setWordStyle(span, op, blur, translateY);
                  });
                });
              }
            }
          }
        }
      }
    };

    // Same-frame updates from the shared scroll loop (no rAF lag)
    return onScrollFrame(updateScroll);
  }, []);

  let clarityWordCounter = 0;

  return (
    <>
      {/* Sequence 1: Pinned Focus Areas heading */}
      <div
        ref={sectionRef}
        id="about-intro"
        className="relative h-[245vh] bg-white"
        aria-label="Focus areas"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-white">
          <div className="absolute inset-0 flex items-center justify-center motion-safe:justify-start overflow-hidden pointer-events-none select-none">
            <div
              ref={textTrackRef}
              className="whitespace-nowrap font-archivo-expanded text-[clamp(120px,22vw,350px)] font-medium tracking-[-0.04em] text-[#090909] leading-none will-change-transform"
            >
              Focus areas
            </div>
          </div>
        </div>
      </div>

      {/* Sequence 2: 5 Focus Areas with In-Place Dynamic Left Text */}
      <div id="focus-areas" className="relative w-full bg-white text-[#090909]">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 box-border">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-20 xl:gap-24 items-start relative">

            {/* Pinned Left Column: Stays fixed at eye level; content changes dynamically in place! */}
            <div className="lg:col-span-5 min-w-0 w-full hidden lg:block lg:sticky lg:top-[34vh] self-start z-20">
              <div className="relative w-full max-w-[440px] min-h-[160px]">
                {FOCUS_ITEMS.map((item, idx) => {
                  const words = item.quote.split(' ');

                  return (
                    <div
                      key={idx}
                      ref={(el) => {
                        leftQuoteRefs.current[idx] = el;
                      }}
                      className="absolute inset-0 flex flex-col justify-start will-change-[opacity,filter,transform] pointer-events-none"
                      style={{ opacity: idx === 0 ? 1 : 0 }}
                    >
                      <p className="font-archivo text-[#090909] text-[clamp(1.15rem,1.7vw,24px)] leading-[1.5] tracking-[-0.015em] font-normal m-0 text-left">
                        {words.map((word, wIdx) => (
                          <span
                            key={wIdx}
                            ref={(el) => {
                              focusWordRefs.current[idx][wIdx] = el;
                            }}
                            className="inline-block mr-[0.28em] opacity-0 blur-[14px] translate-y-2"
                          >
                            {word}
                          </span>
                        ))}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: 5 items */}
            <div className="lg:col-span-7 min-w-0 w-full flex flex-col items-start space-y-36 sm:space-y-48 lg:space-y-64 pt-16 sm:pt-24 lg:pt-32 pb-24 sm:pb-32 lg:pb-36">
              {FOCUS_ITEMS.map((item, idx) => {
                return (
                  <div
                    key={idx}
                    id={idx === 4 ? 'focus-item-4' : undefined}
                    ref={(el) => {
                      rightItemRefs.current[idx] = el;
                    }}
                    className="w-full flex flex-col items-start min-h-[70vh] lg:min-h-[85vh] justify-center scroll-mt-24"
                  >
                    {/* Mobile-only quote */}
                    <div className="block lg:hidden mb-8">
                      <p className="font-archivo text-[#090909]/75 text-[clamp(1.1rem,4vw,18px)] leading-[1.5] tracking-[-0.015em] font-normal m-0 text-left">
                        {item.quote}
                      </p>
                    </div>

                    <h2 className="font-archivo-expanded text-[clamp(2.8rem,6.8vw,82px)] font-normal text-[#090909] leading-[1.02] tracking-[-0.035em] m-0 mb-10 sm:mb-14 text-left">
                      {item.titleLines.map((line, lIdx) => (
                        <span key={lIdx} className="block">
                          {line}
                        </span>
                      ))}
                    </h2>

                    <div className="relative w-full max-w-[580px] aspect-[16/10] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 580px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>

      {/* Sequence 3: Clarity statement and horizontal cards */}
      <section
        ref={clarityTrackRef}
        className="relative w-full h-[724vh] bg-white z-30 -mt-[2px] overflow-visible"
      >
        <div
          ref={clarityStickyRef}
          className="sticky top-0 h-screen h-[100svh] w-full flex items-center justify-center px-6 sm:px-12 lg:px-20 box-border overflow-hidden"
          style={{ backgroundColor: '#ffffff' }}
        >
          {/* Clarity statement, followed by the three horizontal cards. */}
          <div
            ref={clarityTextWrapRef}
            className="absolute inset-0 z-20 grid items-center pointer-events-none transition-opacity duration-150"
          >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-20">
              <div className="grid gap-6 py-8 sm:gap-8 sm:py-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 lg:py-14">
              <h2 className="m-0 font-archivo-expanded text-[clamp(2.4rem,min(7vw,12svh),6.5rem)] font-normal leading-[0.97] tracking-[-0.055em] text-white">
                {CLARITY_HEADLINE_LINES.map((line, lIdx) => (
                  <span key={lIdx} className="block">
                    {line.map((word) => {
                      const idx = clarityWordCounter++;
                      return (
                        <span
                          key={idx}
                          ref={(el) => {
                            clarityWordRefs.current[idx] = el;
                          }}
                          className="inline-block"
                        >
                          {word}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </h2>
              <p className="m-0 max-w-[37ch] font-archivo text-[clamp(1rem,1.75vw,1.5rem)] leading-[1.5] tracking-[-0.015em] text-[#d4d4d8] lg:pl-10">
                {CLARITY_BODY_WORDS.map((word) => {
                  const idx = clarityWordCounter++;
                  return (
                    <span
                      key={idx}
                      ref={(el) => {
                        clarityWordRefs.current[idx] = el;
                      }}
                      className="inline-block mr-[0.28em]"
                    >
                      {word}
                    </span>
                  );
                })}
              </p>
              </div>
            </div>
          </div>

          {/* Layer 2: Horizontal Scroll Track (3 Cards) */}
          <div
            ref={horizontalTrackRef}
            className="absolute top-0 left-0 h-full flex flex-row flex-nowrap items-center z-30 will-change-[transform,opacity] pointer-events-none select-none"
            style={{ width: '300%', transform: 'translate3d(100vw, 0, 0)', opacity: 0 }}
          >
            {HORIZONTAL_CARDS.map((card, idx) => {
              // Cards 1 & 2 stay in the dark theme; Card 3 ("Momentum") arrives
              // once the section background has already crossed to white.
              const isDark = idx < 2;
              return (
                <div
                  key={idx}
                  className="w-1/3 h-full flex items-center justify-center shrink-0 px-6 sm:px-10 lg:px-12 pt-16 box-border pointer-events-none"
                >
                  <div className="grid w-full max-w-[1320px] min-w-0 items-center gap-4 sm:gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-[clamp(20px,2.5vw,40px)]">

                    {/* Left Title */}
                    <div className="min-w-0 lg:self-start lg:justify-self-end lg:pt-8">
                      <h3 className={`font-archivo-expanded text-[clamp(1.65rem,3.6vw,54px)] font-normal leading-[1.1] tracking-[-0.025em] m-0 text-left pointer-events-none ${isDark ? 'text-white' : 'text-[#090909]'}`}>
                        {card.number}{' '}{card.titleLine1}<br />{card.titleLine2}
                      </h3>
                    </div>

                    {/* Center Image from public/images */}
                    <div className="relative mx-auto h-[min(39svh,340px)] w-full min-w-0 lg:h-[min(57svh,500px)]">
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 1024px) 340px, 420px"
                        className="object-contain pointer-events-none"
                        style={isDark ? { filter: 'brightness(0) invert(1)' } : undefined}
                      />
                    </div>

                    {/* Right Description: Aligned to bottom right */}
                    <div className="lg:self-end min-w-0 max-w-[32ch] self-center lg:self-end lg:pb-8">
                      <p className={`font-archivo text-[clamp(0.95rem,1.35vw,19px)] font-normal leading-[1.5] tracking-[-0.015em] m-0 text-left pointer-events-none ${isDark ? 'text-[#d4d4d8]' : 'text-[#1a1a1a]'}`}>
                        {card.description.split(' ').map((word, wIdx) => (
                          <span
                            key={wIdx}
                            ref={(el) => {
                              if (!cardDescWordRefs.current[idx]) {
                                cardDescWordRefs.current[idx] = [];
                              }
                              cardDescWordRefs.current[idx][wIdx] = el;
                            }}
                            className="inline-block mr-[0.25em] last:mr-0 opacity-0"
                            style={{
                              filter: 'blur(12px)',
                              transform: 'translate3d(0, 14px, 0)',
                            }}
                          >
                            {word}
                          </span>
                        ))}
                      </p>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </>
  );
}
