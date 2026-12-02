"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useIsoLayoutEffect } from "@/lib/gsap";
import { REVEAL } from "@/lib/motion";

/**
 * Scroll-into-view entrances. Each fires once, when the element's top passes
 * 85% of the viewport:
 *   item     y 100% -> 0 + fade (short text)
 *   fade     opacity only
 *   heading  y 110% -> 0, meant for a line inside a .mask parent
 *   rise     y 40px -> 0 + fade (cards and blocks)
 *   line     scaleX 0 -> 1 (rules; give the element its own origin class)
 */
export type RevealVariant = "item" | "fade" | "heading" | "rise" | "line";

const build = (variant: RevealVariant) => {
  switch (variant) {
    case "fade":
      return { from: { autoAlpha: 0 }, to: { autoAlpha: 1, duration: REVEAL.fade.dur } };
    case "heading":
      return {
        from: { yPercent: 110 },
        to: { yPercent: 0, duration: REVEAL.heading.dur, ease: REVEAL.heading.ease },
      };
    case "rise":
      return {
        from: { y: REVEAL.rise.fromY, autoAlpha: 0 },
        to: { y: 0, autoAlpha: 1, duration: REVEAL.rise.dur, ease: REVEAL.rise.ease },
      };
    case "line":
      return {
        from: { scaleX: 0 },
        to: { scaleX: 1, duration: REVEAL.line.dur, ease: REVEAL.line.ease },
      };
    default:
      return {
        from: { yPercent: 100, autoAlpha: 0 },
        to: { yPercent: 0, autoAlpha: 1, duration: REVEAL.item.dur, ease: REVEAL.item.ease },
      };
  }
};

export function Reveal({
  children,
  className,
  as: Tag = "div",
  variant = "item",
  delay = 0,
  id,
}: {
  children?: ReactNode;
  className?: string;
  as?: ElementType;
  variant?: RevealVariant;
  /** Seconds; staggers siblings that enter together. */
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // gsap.context reverts every tween and ScrollTrigger made inside it, so
    // StrictMode's double mount cannot leave a second trigger registered.
    const ctx = gsap.context(() => {
      const { from, to } = build(variant);
      gsap.fromTo(el, from, {
        ...to,
        delay,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onComplete() {
          // Release the clip so descenders are not sheared at rest.
          const mask = el.parentElement;
          if (mask?.classList.contains("mask")) mask.style.overflow = "visible";
        },
      });
    }, el);

    return () => ctx.revert();
  }, [variant, delay]);

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
