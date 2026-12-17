import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRightIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { PageTransition } from "@/components/page-transition";
import { ButtonLink, Container, PageHeader, SectionHeading } from "@/components/ui";
import { about, education, hardware, profile } from "@/data/profile";
import { hasPhoto } from "@/lib/resume";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}: background, interests, education and career goals.`,
};

export default function AboutPage() {
  const photo = hasPhoto();
  const facts: [string, string][] = [
    ["Based in", profile.location],
    ["Studying", `${education.degree}, ${education.minor}`],
    ["University", education.school],
    ["Graduating", profile.graduation],
    ["Looking for", "New-grad software engineering and IT roles"],
  ];

  return (
    <PageTransition>
      <Container>
        <PageHeader eyebrow="About me" title="Software, hardware, and the people in between." />

        <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-7">
            {about.paragraphs.map((p, i) => (
              <Reveal key={p.slice(0, 24)} delay={i * 0.06}>
                <p
                  className={
                    i === 0
                      ? "text-[clamp(1.35rem,2.6vw,1.9rem)] leading-snug font-medium tracking-[-0.02em] text-ink"
                      : "text-lg leading-relaxed text-muted"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15} className="h-fit lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[28px] border border-line bg-surface">
              {photo && (
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  width={704}
                  height={704}
                  className="aspect-square w-full object-cover"
                />
              )}
              <dl className="space-y-5 p-7">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold tracking-[0.18em] text-red uppercase">{k}</dt>
                    <dd className="mt-1 text-[15px] text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <section className="mt-32">
          <SectionHeading eyebrow="Off the clock" title={hardware.title} lead={hardware.lead} />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {hardware.items.map((h, i) => (
              <Reveal key={h.title} delay={(i % 3) * 0.06} y={14}>
                <div className="h-full rounded-3xl border border-line bg-surface p-6">
                  <p className="text-sm font-semibold text-red">0{i + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight">{h.title}</h3>
                  <p className="mt-1 text-[15px] text-muted">{h.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-32">
          <SectionHeading eyebrow="Career goals" title="Three paths. One foundation." />
          <div className="grid gap-10 md:grid-cols-3 md:gap-6">
            {about.careerPaths.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <div className="border-t border-white/15 pt-6">
                  <p className="text-sm font-semibold text-red">0{i + 1}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-20 flex flex-wrap gap-3">
          <ButtonLink href="/projects">
            See my projects <ArrowRightIcon />
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost">
            Contact me
          </ButtonLink>
        </Reveal>
      </Container>
    </PageTransition>
  );
}
