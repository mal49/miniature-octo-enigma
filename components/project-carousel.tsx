"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Slide } from "@/data/projects";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/** The screenshot, zoomed onto a slide's detail when it has one. */
function Shot({ src, slide, sizes }: { src: string; slide: Slide; sizes: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      className="object-cover object-top"
      style={slide.zoom ? { transform: `scale(${slide.zoom})`, transformOrigin: slide.focus } : undefined}
    />
  );
}

/**
 * A native scroll-snap track, so touch swipes, trackpads and arrow keys all
 * work without a gesture library. The arrows and thumbnails scroll the track;
 * the track's position decides which slide is current.
 */
export function ProjectCarousel({ image, slides, title }: { image: string; slides: Slide[]; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = slides.length > 1;

  // The track is `relative`, so each slide's offsetLeft is measured inside its scroll content.
  const slideAt = (i: number) => track.current?.children[i] as HTMLElement | undefined;

  const go = (i: number) => {
    const el = track.current;
    const slide = slideAt(i);
    if (!el || !slide) return;
    el.scrollTo({ left: slide.offsetLeft - slideAt(0)!.offsetLeft, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    const step = (slideAt(1)?.offsetLeft ?? 0) - (slideAt(0)?.offsetLeft ?? 0);
    if (!el || !step) return;
    // The last slide may not reach the snap point, so reaching the end counts as it.
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setIndex(atEnd ? slides.length - 1 : Math.round(el.scrollLeft / step));
  };

  return (
    <section aria-roledescription="carousel" aria-label={`${title} screenshots`} className="flex flex-col">
      <div
        ref={track}
        onScroll={many ? onScroll : undefined}
        tabIndex={many ? 0 : undefined}
        aria-label={many ? "Screenshots, scroll sideways" : undefined}
        className="no-scrollbar relative flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 md:scroll-px-12 md:gap-4 md:px-12"
      >
        {slides.map((s, i) => (
          <div
            key={s.caption}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${s.caption}`}
            className={cn(
              "relative aspect-[3/2] shrink-0 snap-start overflow-hidden rounded-[1.25rem] bg-surface md:aspect-[13/8] md:rounded-3xl",
              many ? "w-[85%] md:w-[72%]" : "w-full"
            )}
          >
            <Shot src={image} slide={s} sizes="(max-width: 767px) 85vw, 72vw" />
          </div>
        ))}
      </div>

      {many && (
        <div className="mt-3 flex items-center justify-between gap-8 px-4 md:mt-4 md:px-12">
          <p aria-live="polite" className="flex items-baseline gap-3">
            <span className="font-mono text-[0.8125rem]">
              {pad(index + 1)} / {pad(slides.length)}
            </span>
            <span className="text-[0.9375rem] text-ink-muted">{slides[index].caption}</span>
          </p>

          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.caption}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${s.caption}`}
                aria-current={i === index}
                className={cn(
                  "relative h-10 w-14 overflow-hidden rounded-lg border-2 bg-surface transition-[opacity,border-color] duration-300 md:h-16 md:w-24 md:rounded-[0.625rem]",
                  i === index ? "border-ink" : "border-transparent opacity-50 hover:opacity-100"
                )}
              >
                <Shot src={image} slide={s} sizes="96px" />
              </button>
            ))}
          </div>

          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label="Previous screenshot"
              className="group flex size-12 items-center justify-center rounded-full border border-paper text-ink transition-colors hover:bg-surface disabled:text-ink-muted disabled:hover:bg-transparent"
            >
              <Icon name="chevron-left" className="nudge-l size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              disabled={index === slides.length - 1}
              aria-label="Next screenshot"
              className="group flex size-12 items-center justify-center rounded-full bg-ink text-surface transition-colors hover:bg-flame hover:text-ink disabled:bg-paper disabled:text-ink-muted"
            >
              <Icon name="chevron-right" className="nudge-r size-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
