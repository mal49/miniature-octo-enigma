import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { projects } from "@/data/projects";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="flex flex-col px-4 pb-16 md:px-12 md:pb-[7.5rem]">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex items-start">
          <div className="mask -mt-[0.12em] pt-[0.12em]">
            <Reveal as="h2" id="work-title" variant="heading" className="t-mega text-[min(16.4vw,10rem)] md:text-[min(11.1vw,10rem)]">
              Selected
            </Reveal>
          </div>
          <Reveal
            variant="fade"
            delay={0.5}
            className="ml-1.5 mt-1.5 flex size-6 items-center justify-center rounded-full bg-flame text-sm font-bold md:size-8 md:text-base"
          >
            <span className="sr-only">Projects: </span>
            {projects.length}
          </Reveal>
        </div>
        <Reveal as="p" variant="fade" className="max-w-[18.75rem] text-sm text-ink-muted md:pb-2 md:text-base">
          Shipped builds for real customers, from photostrip ordering to camera rentals.
        </Reveal>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:mt-14 md:grid-cols-3 md:gap-x-4 md:gap-y-12">
        {projects.map((p, i) => (
          <Reveal
            as="li"
            key={p.slug}
            variant="rise"
            delay={(i % 3) * 0.08}
            className={p.featured ? "md:col-span-2" : undefined}
          >
            <Link href={`/work/${p.slug}`} className="group flex h-full flex-col">
              <span
                className={`relative block aspect-[4/3] overflow-hidden rounded-xl bg-surface md:rounded-[1.25rem] ${p.featured ? "md:aspect-auto md:min-h-0 md:flex-1" : ""}`}
              >
                <Image
                  src={p.slides[0].src}
                  alt={`Screenshot of ${p.title}`}
                  fill
                  sizes={p.featured ? "(max-width: 767px) 50vw, 66vw" : "(max-width: 767px) 50vw, 33vw"}
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:scale-[1.04]"
                />
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-3 md:mt-4">
                <span className="text-sm font-semibold leading-tight tracking-[-0.02em] md:text-xl">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                    {p.title}
                  </span>
                </span>
                <span className="hidden font-mono text-[0.8125rem] text-ink-muted md:inline">
                  ({String(i + 1).padStart(2, "0")})
                </span>
              </span>
              <span className="mt-1 text-xs text-ink-muted md:text-sm">
                {p.client && <span className="text-ink">Client work · </span>}
                <span className="md:hidden">{p.tech.slice(0, 2).join(" / ")}</span>
                <span className="hidden md:inline">{p.tech.slice(0, 3).join(" / ")}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
