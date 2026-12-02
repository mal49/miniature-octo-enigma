"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "@/lib/gsap";
import { EASE, INTRO } from "@/lib/motion";
import { hero, site } from "@/data/content";
import { Icon } from "@/components/icons";
import { PrismLight } from "@/components/prism-light";

/**
 * Wordmark row and the dark hero card. Entrance on every load: the two words
 * rise out of their masks, the card unclips upward while its light settles
 * from a zoom, then the tabs and copy follow. While scrolling past, the light
 * drifts slower than the card for a little depth.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Clip only while the words rise; padded so glyph tops above the 0.85
      // line box are never sheared.
      const masks = gsap.utils.toArray<HTMLElement>("[data-word-mask]");
      gsap.set(masks, { overflow: "hidden" });

      gsap
        .timeline()
        .from(
          "[data-word]",
          {
            yPercent: 110,
            duration: INTRO.wordmark.dur,
            stagger: INTRO.wordmark.stagger,
            ease: EASE.inOutCubic,
            onComplete: () => void gsap.set(masks, { overflow: "visible" }),
          },
          INTRO.wordmark.at
        )
        .from(
          "[data-card]",
          { clipPath: "inset(100% 0% 0% 0% round 1.5rem)", duration: INTRO.card.dur, ease: EASE.inOutQuart },
          INTRO.card.at
        )
        .from(
          "[data-light]",
          { scale: INTRO.image.fromScale, duration: INTRO.image.dur, ease: EASE.outExpo },
          INTRO.image.at
        )
        .from(
          "[data-tab]",
          { y: 16, autoAlpha: 0, duration: INTRO.tabs.dur, stagger: INTRO.tabs.stagger, ease: EASE.outCubic },
          INTRO.tabs.at
        )
        .from(
          "[data-copy]",
          { y: 24, autoAlpha: 0, duration: INTRO.copy.dur, stagger: INTRO.copy.stagger, ease: EASE.outCubic },
          INTRO.copy.at
        );

      gsap.to("[data-light-wrap]", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: "[data-card]", start: "top top", end: "bottom top", scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="Intro">
      <h1 className="flex items-end justify-between px-4 pb-3 pt-4 md:px-12 md:pb-4 md:pt-5">
        <span className="sr-only">{site.fullName}</span>
        <span data-word-mask aria-hidden className="t-mega -mt-[0.12em] flex items-start pt-[0.12em] text-[min(19.5vw,7rem)] md:text-[min(12.78vw,11.5rem)]">
          <span data-word className="block">Neko</span>
          <span data-word className="ml-[0.03em] mt-[0.05em] block text-[0.24em] tracking-normal">®</span>
        </span>
        <span data-word-mask aria-hidden className="t-mega -mt-[0.12em] pt-[0.12em] text-[min(19.5vw,7rem)] md:text-[min(12.78vw,11.5rem)]">
          <span data-word className="block">Labz</span>
        </span>
      </h1>

      <div
        data-card
        className="relative mx-2 flex h-[600px] flex-col justify-between overflow-hidden rounded-[1.25rem] bg-ink text-surface md:mx-6 md:h-[640px] md:rounded-3xl"
      >
        <div data-light-wrap aria-hidden className="absolute inset-0">
          {/* The still shows first and stays as the fallback when WebGL is unavailable. */}
          <div data-light className="absolute inset-0">
            <Image
              src="/hero-prism.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-left md:object-center"
            />
            <PrismLight className="absolute inset-0 size-full" />
          </div>
        </div>

        <ul className="relative grid grid-cols-2 gap-x-3 px-4 pt-1 md:grid-cols-4 md:gap-4 md:px-6 md:pt-2">
          {hero.tabs.map((t) => (
            <li
              data-tab
              key={t}
              className="flex h-10 items-center justify-center border-b border-ink-muted text-[0.8125rem] font-medium md:h-12 md:text-[0.9375rem]"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="relative flex flex-col gap-6 px-4 pb-4 md:flex-row md:items-end md:justify-between md:px-6 md:pb-6">
          <div className="flex flex-col">
            <span data-copy className="t-eyebrow text-[0.6875rem] opacity-80 md:text-[0.8125rem]">
              {hero.eyebrow}
            </span>
            <p
              data-copy
              className="mt-3 max-w-[42.5rem] text-[2.375rem] font-medium leading-[1.02] tracking-[-0.035em] md:mt-3.5 md:text-[3.5rem]"
            >
              {hero.headline}
            </p>
          </div>

          <div data-copy className="flex flex-col gap-2 md:flex-row md:items-center md:gap-2.5">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 md:gap-2.5"
            >
              <span className="relative size-[3.25rem] shrink-0 overflow-hidden rounded-xl bg-surface md:size-16 md:rounded-[0.875rem]">
                <Image
                  src="/me-cartoon-pic.png"
                  alt={`Portrait of ${site.author}`}
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </span>
              <span className="flex h-[3.25rem] flex-1 flex-col justify-center rounded-xl bg-ink-alt px-3.5 transition-colors group-hover:bg-[#2c2c2c] md:h-16 md:rounded-[0.875rem] md:px-[1.125rem]">
                <span className="text-[0.9375rem] font-semibold leading-[1.2] md:text-base">
                  Contact {site.firstName}
                </span>
                <span className="text-xs leading-[1.3] opacity-70 md:text-[0.8125rem]">
                  Founder, {site.fullName}
                </span>
              </span>
            </a>
            <a
              href="#contact"
              className="group flex h-[3.25rem] items-center justify-center gap-2 rounded-xl bg-surface px-[1.375rem] text-base font-semibold text-ink transition-colors hover:bg-flame md:h-16 md:rounded-[0.875rem]"
            >
              Start a project
              <Icon name="arrow-up-right" className="nudge-ur size-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
