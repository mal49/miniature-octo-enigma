import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Icon } from "@/components/icons";
import { Nav } from "@/components/nav";
import { ProjectCarousel } from "@/components/project-carousel";
import { Reveal } from "@/components/reveal";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const project = projects[i];
  const next = projects[(i + 1) % projects.length];
  const service = services.find((s) => s.id === project.service);
  const tags = [project.client ? "Client work" : null, project.category, ...project.tech.slice(0, 2)]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <Nav />
      <main>
        <header className="flex flex-col px-4 pb-6 pt-6 md:px-12 md:pb-8">
          <Link href="/#work" className="group flex w-fit items-center gap-2 text-[0.9375rem] text-ink-muted transition-colors hover:text-ink">
            <Icon name="arrow-left" className="nudge-l size-4" />
            All work
          </Link>

          <div className="mt-6 flex flex-col gap-4 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-12">
            <div className="mask -mt-[0.12em] min-w-0 pt-[0.12em]">
              <Reveal as="h1" variant="heading" className="t-mega text-[min(16.4vw,4rem)] md:text-[min(7.78vw,7rem)]">
                {project.shortTitle}
              </Reveal>
            </div>

            <Reveal variant="rise" delay={0.2} className="flex flex-col md:w-[30rem] md:shrink-0 md:pb-1.5">
              <p className="text-lg leading-[1.45]">{project.summary}</p>
              <div className="mt-3 flex flex-col gap-5 md:mt-5 md:flex-row-reverse md:items-center md:justify-end md:gap-4">
                <span className="text-sm text-ink-muted">{tags}</span>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-[3.25rem] items-center justify-center gap-2 rounded-[0.875rem] bg-ink px-5 text-[0.9375rem] font-semibold text-surface transition-colors hover:bg-flame hover:text-ink md:h-12"
                >
                  Visit live site
                  <Icon name="arrow-up-right" className="nudge-ur size-[18px]" />
                </a>
              </div>
            </Reveal>
          </div>
        </header>

        <Reveal variant="fade">
          <ProjectCarousel slides={project.slides} title={project.shortTitle} />
        </Reveal>

        <section aria-labelledby="does-title" className="flex flex-col px-4 pt-14 md:px-12 md:pt-[4.5rem]">
          <div className="mask">
            <Reveal as="h2" id="does-title" variant="heading" className="text-2xl font-semibold tracking-[-0.02em]">
              What it does
            </Reveal>
          </div>
          <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-6">
            {project.steps.map((s, n) => (
              <li key={s.title} className="relative flex flex-col pt-4">
                <Reveal variant="line" delay={n * 0.1} className="absolute inset-x-0 top-0 h-px origin-left bg-ink" />
                <Reveal variant="rise" delay={n * 0.1 + 0.2} className="flex flex-col">
                  <span className="font-mono text-[0.8125rem] text-ink-muted">{String(n + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2.5 text-[1.1875rem] font-semibold tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-ink-muted">{s.copy}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="Next steps" className="grid grid-cols-1 gap-3 px-4 pb-16 pt-14 md:grid-cols-[2fr_1fr] md:gap-4 md:px-12 md:pb-20 md:pt-[4.5rem]">
          <Reveal variant="rise" className="flex flex-col gap-6 rounded-3xl bg-surface p-6 md:flex-row md:items-center md:justify-between md:gap-8 md:p-9">
            <div className="flex flex-col">
              <h2 className="text-[1.625rem] font-medium leading-[1.15] tracking-[-0.03em] md:text-3xl">{project.cta}</h2>
              {service && (
                <p className="mt-2 text-ink-muted">
                  {service.builds} {service.priceLabel === "From" ? `start from ${service.price}` : `are priced ${service.price.toLowerCase()}`}.
                </p>
              )}
            </div>
            <a
              href="#contact"
              className="group flex h-[3.25rem] shrink-0 items-center justify-center gap-2 rounded-[0.875rem] bg-flame px-[1.375rem] text-[0.9375rem] font-semibold transition-colors hover:bg-ink hover:text-surface"
            >
              Start a project
              <Icon name="arrow-up-right" className="nudge-ur size-[18px]" />
            </a>
          </Reveal>

          <Reveal variant="rise" delay={0.1}>
            <Link
              href={`/work/${next.slug}`}
              className="group flex h-full items-center gap-4 rounded-3xl border border-paper p-3 transition-colors hover:bg-surface md:p-4"
            >
              <span className="relative h-[4.5rem] w-24 shrink-0 overflow-hidden rounded-[0.875rem] bg-surface md:h-[5.625rem] md:w-[7.5rem]">
                <Image
                  src={next.slides[0].src}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </span>
              <span className="flex flex-1 flex-col">
                <span className="text-[0.8125rem] text-ink-muted">Next project</span>
                <span className="mt-0.5 text-lg font-semibold leading-tight tracking-[-0.02em]">{next.title}</span>
              </span>
              <Icon name="arrow-right" className="nudge-r size-[1.375rem] shrink-0" />
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
