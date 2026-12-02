import Link from "next/link";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { site } from "@/data/content";
import { care, pricingSteps, services, startingPrice } from "@/data/services";
import { cn } from "@/lib/utils";

const STAGGER = 0.08;

/** How pricing works, the one-off project prices and ongoing care. Shared by / and /pricing. */
export function Pricing({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="services" aria-labelledby="pricing-title" className="flex flex-col px-4 py-16 md:px-12 md:py-[7.5rem]">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:grid-rows-[14.5rem_14.5rem] md:gap-4">
        <Reveal
          variant="rise"
          className="col-span-2 flex flex-col justify-between gap-6 rounded-[1.25rem] bg-surface p-5 md:row-span-2 md:rounded-3xl md:p-10"
        >
          <div className="flex flex-col">
            <span className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 rounded-full bg-flame" />
              <span className="t-eyebrow text-[0.8125rem] font-medium">How pricing works</span>
            </span>
            <Heading
              id="pricing-title"
              className="mt-4 text-[2rem] font-medium leading-[1.06] tracking-[-0.04em] md:mt-6 md:text-5xl"
            >
              Clear starting prices, and one fixed quote before any work begins.
            </Heading>
            <p className="mt-4 text-ink-muted md:hidden">
              The price shown is where each kind of project starts. Your final price is set in a written quote.
            </p>
          </div>
          <div className="flex items-end justify-between gap-8">
            <p className="hidden max-w-[22.5rem] text-ink-muted md:block">
              The price shown is where each kind of project starts. Your final price is set in a written quote.
            </p>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold"
            >
              <span className="underline decoration-1 underline-offset-[5px] transition-colors group-hover:text-flame">
                Book a short call
              </span>
              <Icon name="arrow-up-right" className="nudge-ur size-4" />
            </a>
          </div>
        </Reveal>

        {pricingSteps.map((s, i) => {
          const dark = s.n === "02";
          return (
            <Reveal
              key={s.n}
              variant="rise"
              delay={(i + 1) * STAGGER}
              className={cn(
                "flex min-h-[8.5rem] flex-col justify-between gap-6 rounded-[1.25rem] p-4 transition-transform duration-500 hover:-translate-y-1 md:rounded-3xl md:p-7",
                dark ? "bg-ink text-surface" : "bg-surface"
              )}
            >
              <div className="flex items-center justify-between">
                <Icon name={s.icon} className="size-[1.375rem]" />
                <span className={cn("font-mono text-[0.8125rem]", dark ? "opacity-60" : "text-ink-muted")}>{s.n}</span>
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-semibold tracking-[-0.02em] md:text-[1.375rem]">{s.title}</h3>
                <p className={cn("mt-1.5 text-[0.8125rem] leading-[1.45] md:text-[0.9375rem]", dark ? "opacity-70" : "text-ink-muted")}>
                  {s.copy}
                </p>
              </div>
            </Reveal>
          );
        })}

        <Reveal
          variant="rise"
          delay={4 * STAGGER}
          className="flex min-h-[8.5rem] flex-col justify-between gap-6 rounded-[1.25rem] bg-flame p-4 md:rounded-3xl md:p-7"
        >
          <span className="t-eyebrow font-medium">Projects start from</span>
          <div className="flex flex-col">
            <span className="text-[2rem] font-semibold leading-none tracking-[-0.04em] md:text-[3.25rem]">
              {startingPrice}
            </span>
            <span className="mt-2 text-[0.8125rem] leading-[1.45] md:text-[0.9375rem]">
              Ongoing care from {care.hourly.price} {care.hourly.unit}.
            </span>
          </div>
        </Reveal>
      </div>

      <GroupHeader title="One-off projects" note="Pay once per project. Final price depends on scope." className="mt-14 md:mt-20" />
      <ul className="mt-5 grid grid-cols-1 gap-3 md:mt-6 md:grid-cols-2 md:gap-4 lg:grid-cols-5">
        {services.map((s, i) => (
          <Reveal
            as="li"
            key={s.id}
            variant="rise"
            delay={i * STAGGER}
            className="grid grid-cols-[1fr_auto] gap-x-4 rounded-[1.125rem] bg-surface p-6 transition-shadow duration-500 hover:shadow-[0_18px_40px_-24px_rgb(20_20_20/0.35)] lg:flex lg:flex-col"
          >
            <h3 className="flex items-center gap-2.5 self-start text-[0.9375rem] font-semibold leading-[1.3]">
              <Icon name={s.icon} className="size-5 shrink-0" />
              {s.title}
            </h3>
            <div className="flex flex-col items-end text-right lg:mt-6 lg:items-start lg:text-left">
              <span className="t-eyebrow text-ink-muted">{s.priceLabel}</span>
              <span className="mt-1 text-2xl font-semibold leading-[1.05] tracking-[-0.03em] lg:text-[2.125rem]">
                {s.price}
              </span>
            </div>
            <p className="col-span-2 mt-4 text-sm text-ink-muted lg:min-h-[3.9375rem]">{s.blurb}</p>
            <CheckList items={s.points} className="col-span-2 mt-4 border-t border-paper pt-4" />
          </Reveal>
        ))}
      </ul>

      <GroupHeader title="Ongoing care" note="For a site I built or one you already have." className="mt-14 md:mt-16" />
      <div className="mt-5 grid grid-cols-2 gap-2 md:mt-6 md:grid-cols-3 md:gap-4">
        <Reveal
          variant="rise"
          className="order-3 col-span-2 flex flex-col justify-between rounded-[1.125rem] border border-paper p-6 md:order-none md:col-span-1"
        >
          <h3 className="text-[1.0625rem] font-semibold">{care.title}</h3>
          <CheckList items={care.points} className="mt-5" />
        </Reveal>
        <PriceCard {...care.retainer} dark delay={STAGGER} />
        <PriceCard {...care.hourly} delay={2 * STAGGER} />
      </div>

      <p className="mt-8 text-sm text-ink-muted">
        All prices in Malaysian Ringgit. Cancellations are covered in the{" "}
        <Link href="/policies/refund" className="underline decoration-1 underline-offset-4 hover:text-ink">
          refund policy
        </Link>
        .
      </p>
    </section>
  );
}

function GroupHeader({ title, note, className }: { title: string; note: string; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between", className)}>
      <div className="mask">
        <Reveal as="h3" variant="heading" className="text-[1.625rem] font-semibold tracking-[-0.02em] md:text-[1.75rem]">
          {title}
        </Reveal>
      </div>
      <Reveal as="p" variant="fade" className="text-sm text-ink-muted md:text-[0.9375rem]">
        {note}
      </Reveal>
    </div>
  );
}

function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {items.map((p) => (
        <li key={p} className="flex items-start gap-2 text-sm leading-[1.45]">
          <Icon name="check" className="mt-[3px] size-3.5 shrink-0 text-flame" />
          {p}
        </li>
      ))}
    </ul>
  );
}

function PriceCard({
  label,
  price,
  unit,
  copy,
  dark,
  delay,
}: {
  label: string;
  price: string;
  unit: string;
  copy: string;
  dark?: boolean;
  delay: number;
}) {
  return (
    <Reveal
      variant="rise"
      delay={delay}
      className={cn(
        "flex flex-col rounded-[1.125rem] p-4 md:p-6",
        dark ? "bg-ink text-surface" : "bg-surface"
      )}
    >
      <span className={cn("t-eyebrow", dark ? "opacity-70" : "text-ink-muted")}>{label}</span>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-1.5">
        <span className="text-[1.75rem] font-semibold leading-none tracking-[-0.03em] md:text-[2.75rem]">{price}</span>
        <span className={cn("text-[0.8125rem] md:text-base", dark ? "opacity-70" : "text-ink-muted")}>{unit}</span>
      </div>
      <p className={cn("mt-4 text-[0.8125rem] md:text-[0.9375rem]", dark ? "opacity-80" : "text-ink-muted")}>{copy}</p>
    </Reveal>
  );
}
