"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let instance: Lenis | null = null;

/** The menu sheet needs to stop/start the same instance the page uses. */
export const getLenis = () => instance;

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Default wrapper is window, so Lenis drives real native scrolling and
    // ScrollTrigger's default scroller already reads correct values. lerp only:
    // Lenis prefers duration when both are set, which reads as lag on the wheel.
    const lenis = new Lenis({ lerp: 0.1 });
    instance = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (t: number) => lenis.raf(t * 1000); // ticker: seconds, lenis: ms
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Lenis smooths the wheel but not link jumps. A link to a spot on the page
    // already open ("#contact", "/#work" while on "/", "/" while on "/") glides
    // there instead. Capture phase, so this runs before next/link's own handler,
    // which then sees defaultPrevented and leaves the route alone.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const target = url.hash ? document.querySelector<HTMLElement>(url.hash) : 0;
      if (target === null) return;
      e.preventDefault();
      // force: the menu sheet stops Lenis while open, and its links land here.
      lenis.scrollTo(target, { duration: 1.2, force: true });
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (instance === lenis) instance = null;
    };
  }, []);

  return <>{children}</>;
}
