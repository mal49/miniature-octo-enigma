import Link from "next/link";
import { navLinks, site, socialLinks } from "@/data/content";
import { policies } from "@/data/policies";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";

export function Footer() {
  return (
    <footer
      id="contact"
      className="mx-4 flex flex-col border-t border-paper pb-8 pt-12 md:mx-12 md:pt-16"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[2fr_1fr_1fr] md:gap-12">
        <div className="col-span-2 flex flex-col items-start md:col-span-1">
          <div className="mask">
            <Reveal as="h2" variant="heading" className="text-[1.75rem] font-medium leading-[1.15] tracking-[-0.03em] md:text-[2rem]">
              Tell me what you’re building.
            </Reveal>
          </div>
          <a href={`mailto:${site.email}`} className="group mt-4 flex items-center gap-1.5 text-[1.0625rem]">
            <span className="underline decoration-1 underline-offset-[5px] transition-colors group-hover:text-flame">
              {site.email}
            </span>
            <Icon name="arrow-up-right" className="nudge-ur size-4" />
          </a>
        </div>

        <FooterColumn title="Pages">
          {navLinks
            .filter((l) => l.label !== "Home")
            .map((l) => (
              <Link key={l.href} href={l.href} className="draw w-fit">
                {l.label}
              </Link>
            ))}
        </FooterColumn>

        <FooterColumn title="Elsewhere">
          {socialLinks.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="draw w-fit">
              {s.label}
            </a>
          ))}
        </FooterColumn>
      </div>

      {/* Business details and policies on every page: the payment gateway's
          merchant review requires them to be visible on the live site. */}
      <div className="mt-12 flex flex-col-reverse gap-6 text-[0.8125rem] leading-[1.6] text-ink-muted md:mt-16 md:flex-row md:items-end md:justify-between md:gap-8">
        <address className="flex flex-col not-italic">
          <span>
            &copy; {new Date().getFullYear()} {site.fullName}
            <span className="hidden md:inline"> &middot; {site.entity}</span>
          </span>
          <span className="md:hidden">{site.entity}</span>
          <span>{site.address}</span>
        </address>

        <nav aria-label="Policies" className="flex flex-wrap gap-x-5 gap-y-1">
          {policies.map((p) => (
            <Link key={p.slug} href={`/policies/${p.slug}`} className="draw transition-colors hover:text-ink">
              {p.title}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 text-[0.9375rem]">
      <span className="t-eyebrow mb-1.5 text-ink-muted">{title}</span>
      {children}
    </div>
  );
}
