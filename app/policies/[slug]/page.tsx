import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { policies } from "@/data/policies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const policy = policies.find((p) => p.slug === slug);
  return { title: policy?.title };
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const policy = policies.find((p) => p.slug === slug);
  if (!policy) notFound();

  return (
    <>
      <Nav />
      <main className="px-4 pb-16 pt-10 md:px-12 md:pb-24 md:pt-16">
        <h1 className="t-mega text-[min(13vw,5rem)]">{policy.title}</h1>
        <p className="t-eyebrow mt-4 text-ink-muted">Last updated {policy.updated}</p>

        <div className="mt-10 flex max-w-[46rem] flex-col gap-3 md:mt-14">
          {policy.sections.map((s) => (
            <section key={s.heading} className="rounded-[1.125rem] bg-surface p-6">
              <h2 className="text-[1.0625rem] font-semibold">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-2 text-[0.9375rem] leading-[1.55] text-ink-muted">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
