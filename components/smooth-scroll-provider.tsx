"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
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

  // A route change while Lenis is still easing (the wheel was used just
  // before the click) lets it carry on toward its old target and override
  // Next's scroll-to-top, so a new page opened at the previous page's offset.
  // Cut that motion on every route change: land on the #hash target or the
  // top, or, for back/forward, wherever the browser restored.
  const pathname = usePathname();
  const firstRoute = useRef(true);
  const popped = useRef(false);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    const lenis = instance;
    if (!lenis) return;
    // Lenis still holds the previous page's scroll limit and would clamp to it.
    lenis.resize();
    if (popped.current) {
      popped.current = false;
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      return;
    }
    const target = location.hash ? document.querySelector<HTMLElement>(location.hash) : null;
    lenis.scrollTo(target ?? 0, { immediate: true, force: true });
  }, [pathname]);

  return <>{children}</>;
}
