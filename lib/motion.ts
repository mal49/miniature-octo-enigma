/** Easing names, as GSAP spells the standard Penner curves. */
export const EASE = {
  inOutCubic: "power2.inOut",
  outCubic: "power2.out",
  inOutQuart: "power3.inOut",
  outExpo: "expo.out",
  outQuad: "power1.out",
} as const;

/** Homepage entrance, in seconds from first paint. */
export const INTRO = {
  wordmark: { at: 0, dur: 1.0, stagger: 0.08 },
  card: { at: 0.35, dur: 1.2 },
  image: { at: 0.35, dur: 1.8, fromScale: 1.15 },
  tabs: { at: 0.9, dur: 0.7, stagger: 0.06 },
  copy: { at: 1.0, dur: 0.8, stagger: 0.08 },
} as const;

/** Menu sheet open/close. */
export const MENU = {
  in: { dur: 0.7, links: { at: 0.2, dur: 0.6, stagger: 0.05 } },
  out: { dur: 0.5 },
} as const;

/** Scroll-into-view reveals. */
export const REVEAL = {
  item: { dur: 0.6, ease: EASE.outQuad },
  fade: { dur: 0.5 },
  heading: { dur: 0.9, ease: EASE.inOutCubic },
  rise: { dur: 0.9, fromY: 40, ease: EASE.outCubic },
  line: { dur: 1.2, ease: EASE.inOutCubic },
} as const;
