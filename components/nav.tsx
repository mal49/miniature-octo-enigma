"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { EASE, MENU } from "@/lib/motion";
import { navLinks, site, socialLinks } from "@/data/content";
import { projects } from "@/data/projects";
import { getLenis } from "@/components/smooth-scroll-provider";
import { Icon } from "@/components/icons";

const BARCODE = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2];
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Home goes unmarked on the homepage, as drawn; a project page marks Work. */
const isCurrent = (href: string, path: string) =>
  href === "/#work" ? path.startsWith("/work/") : href !== "/" && href === path;

function Burger() {
  return (
    <span aria-hidden className="flex w-[1.375rem] flex-col gap-[5px] md:w-6 md:gap-1.5">
      <span className="block h-0.5 w-full bg-ink transition-transform duration-300 group-hover:translate-x-0.5" />
      <span className="block h-0.5 w-full bg-ink transition-transform duration-300 group-hover:-translate-x-0.5" />
    </span>
  );
}

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    toggle.current?.focus();
  }, []);

  return (
    <>
      <header className="mx-4 flex h-14 items-center justify-between border-b border-paper md:mx-12 md:h-16">
        <Link href="/" className="flex items-center gap-5" aria-label={`${site.name} home`}>
          <span className="text-lg font-bold tracking-[-0.04em] md:text-xl">{site.name}®</span>
          <span aria-hidden className="hidden h-[18px] gap-0.5 md:flex">
            {BARCODE.map((w, i) => (
              <span key={i} className="block h-full bg-ink" style={{ width: w }} />
            ))}
          </span>
          <span className="hidden text-[0.6875rem] font-semibold uppercase leading-[1.1] tracking-[0.02em] md:block">
            {site.descriptor[0]}
            <br />
            {site.descriptor[1]}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-8 text-[0.9375rem] font-medium">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isCurrent(l.href, path) ? "page" : undefined}
              className="draw hidden items-start gap-0.5 md:flex"
            >
              {l.label}
              {l.label === "Work" && (
                <span className="flex size-[18px] items-center justify-center rounded-full bg-flame text-xs font-bold leading-none">
                  {projects.length}
                </span>
              )}
            </Link>
          ))}
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="group -m-2 flex items-center gap-2.5 p-2 text-sm"
          >
            <span className="md:sr-only">Menu</span>
            <Burger />
          </button>
        </nav>
      </header>

      <MenuSheet open={open} onClose={close} path={path} />
    </>
  );
}

function MenuSheet({ open, onClose, path }: { open: boolean; onClose: () => void; path: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      if (!open) return;
    }
    const links = el.querySelectorAll("[data-menu-link]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { display: open ? "flex" : "none", yPercent: 0 });
      gsap.set(links, { yPercent: 0, autoAlpha: 1 });
      return;
    }

    const tl = gsap.timeline();
    if (open) {
      tl.set(el, { display: "flex" })
        .fromTo(el, { yPercent: -100 }, { yPercent: 0, duration: MENU.in.dur, ease: EASE.inOutQuart }, 0)
        .fromTo(
          links,
          { yPercent: 100, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: MENU.in.links.dur,
            stagger: MENU.in.links.stagger,
            ease: EASE.outCubic,
          },
          MENU.in.links.at
        );
    } else {
      tl.to(el, { yPercent: -100, duration: MENU.out.dur, ease: EASE.inOutQuart }).set(el, {
        display: "none",
      });
    }
    return () => {
      tl.kill();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const el = panel.current;
    // Lenis drives window scroll itself, so overflow:hidden alone would not stop it.
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    // One tick late: `inert` is still set in the frame the state flips.
    const focusTimer = window.setTimeout(() => el?.querySelector<HTMLElement>(FOCUSABLE)?.focus(), 0);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !el) return;
      const items = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const firstEl = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [open, onClose]);

  return (
    <div
      id="site-menu"
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open}
      className="fixed inset-0 z-50 hidden flex-col bg-ink text-surface"
    >
      <div className="mx-4 flex h-14 items-center justify-between border-b border-ink-muted/40 md:mx-12 md:h-16">
        <span className="text-lg font-bold tracking-[-0.04em] md:text-xl">{site.name}®</span>
        <button
          type="button"
          onClick={onClose}
          className="group -m-2 flex items-center gap-2.5 p-2 text-sm font-medium"
        >
          Close
          <Icon name="x" className="size-5 transition-transform duration-300 group-hover:rotate-90" />
        </button>
      </div>

      <nav aria-label="Menu" className="flex flex-1 flex-col justify-center gap-2 px-4 md:px-12">
        {navLinks.map((l) => (
          <span key={l.href} className="mask -mb-3 block pb-3">
            <Link
              data-menu-link
              href={l.href}
              onClick={onClose}
              aria-current={isCurrent(l.href, path) ? "page" : undefined}
              className="group flex items-start gap-2 text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.05em] text-surface/60 transition-colors hover:text-surface aria-[current=page]:text-surface"
            >
              {l.label}
              {l.label === "Work" && (
                <span className="mt-[0.15em] flex size-[0.3em] min-h-6 min-w-6 items-center justify-center rounded-full bg-flame text-[max(0.14em,0.875rem)] font-bold leading-none tracking-normal text-ink">
                  {projects.length}
                </span>
              )}
            </Link>
          </span>
        ))}
      </nav>

      <div className="mx-4 flex flex-col gap-4 border-t border-ink-muted/40 py-6 text-[0.9375rem] md:mx-12 md:flex-row md:items-center md:justify-between">
        <a href={`mailto:${site.email}`} className="group flex items-center gap-1.5">
          <span className="draw">{site.email}</span>
          <Icon name="arrow-up-right" className="nudge-ur size-4" />
        </a>
        <div className="flex gap-6 text-surface/70">
          {socialLinks.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="draw hover:text-surface">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
