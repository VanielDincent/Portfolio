import type { Metadata } from "next";
import { Reveal, SpotlightCard } from "@/components/motion";
import { PageTransition } from "@/components/page-transition";
import { Container, PageHeader, SectionHeading } from "@/components/ui";
import { education } from "@/data/profile";

export const metadata: Metadata = {
  title: "Education",
  description: "Degree and relevant coursework of Daniel Vincent.",
};

export default function EducationPage() {
  return (
    <PageTransition>
      <Container className="max-w-5xl">
        <PageHeader eyebrow="Education" title={education.school} lead={education.location} />
        <Reveal>
          <SpotlightCard className="rounded-[36px]">
            <div className="relative grid gap-8 p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-end">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(255_59_48/0.22),transparent_70%)] blur-2xl"
              />
              <div className="relative">
                <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] leading-tight font-semibold tracking-[-0.04em]">
                  {education.degree}
                </h2>
                <p className="mt-3 text-lg text-red-soft">{education.concentration}</p>
                <p className="mt-1 text-lg text-muted">{education.minor}</p>
              </div>
              <p className="relative rounded-full border border-white/15 px-4 py-2 text-sm text-ink">
                {education.graduation}
              </p>
            </div>
          </SpotlightCard>
        </Reveal>

        <section className="mt-28">
          <SectionHeading eyebrow="Coursework" title="Relevant coursework." />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {education.coursework.map((c, i) => (
              <li key={c}>
                <Reveal delay={(i % 3) * 0.05} y={12} className="h-full">
                  <div className="flex h-full items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 text-[15px] transition-colors duration-300 hover:border-white/20">
                    <span className="text-sm font-semibold text-red tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {c}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </PageTransition>
  );
}
