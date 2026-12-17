import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArchitectureDiagram } from "@/components/architecture";
import { BrowserFrame } from "@/components/browser-frame";
import { PhoneFrame } from "@/components/phone-frame";
import { ArrowLeftIcon, ArrowRightIcon, ExternalIcon, GitHubIcon } from "@/components/icons";
import { FadeIn, HeroWords, Reveal, ScrollTilt, SpotlightCard } from "@/components/motion";
import { PageTransition } from "@/components/page-transition";
import { ButtonA, Container, Eyebrow, StatusBadge, Tag } from "@/components/ui";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-white/[0.08] py-14 md:grid-cols-[13rem_1fr] md:gap-10">
      <Reveal y={12}>
        <h2 className="text-xs font-semibold tracking-[0.22em] text-red uppercase md:sticky md:top-24">{title}</h2>
      </Reveal>
      <Reveal delay={0.05}>{children}</Reveal>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const shots = project.screenshots ?? [];
  const phoneShots = shots.filter((s) => s.device === "phone");
  const [heroShot, ...moreShots] = shots.filter((s) => s.device !== "phone");

  return (
    <PageTransition>
      <Container className="max-w-5xl">
        <div className="pt-10">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowLeftIcon className="size-3.5 transition-transform group-hover:-translate-x-0.5" /> All projects
          </Link>
        </div>

        <header className="relative pt-14 pb-16 text-center sm:pt-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[420px] w-[90vw] max-w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_59_48/0.2),transparent_70%)] blur-2xl"
          />
          <FadeIn className="flex flex-wrap items-center justify-center gap-4">
            <Eyebrow>{project.kind}</Eyebrow>
            <StatusBadge status={project.status} />
          </FadeIn>
          <h1 className="mt-6 text-[clamp(3rem,9vw,7rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
            <HeroWords text={project.title} wordClassName="text-chrome" delay={0.05} />
          </h1>
          <FadeIn delay={0.3}>
            <p className="mt-5 text-[clamp(1.2rem,2.4vw,1.6rem)] text-red-soft">{project.tagline}</p>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">{project.summary}</p>
          </FadeIn>

          {(project.repo || project.live) && (
            <FadeIn delay={0.45} className="mt-10 flex flex-wrap justify-center gap-3">
              {project.live && (
                <ButtonA href={project.live} target="_blank" rel="noopener noreferrer">
                  Live demo <ExternalIcon />
                </ButtonA>
              )}
              {project.repo && (
                <ButtonA
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={project.live ? "ghost" : "secondary"}
                >
                  <GitHubIcon /> Source code <ExternalIcon />
                </ButtonA>
              )}
            </FadeIn>
          )}
        </header>

        {phoneShots.length > 0 && (
          <div className="relative mb-24 flex flex-col items-center gap-14 sm:flex-row sm:items-start sm:justify-center sm:gap-10 lg:gap-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[60%] w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_59_48/0.22),transparent_70%)] blur-3xl"
            />
            {phoneShots.slice(0, 3).map((s, i) => (
              <FadeIn key={s.src} delay={0.55 + i * 0.15} className={`w-[min(72vw,300px)] ${i % 2 === 1 ? "sm:mt-16" : ""}`}>
                <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2">
                  <PhoneFrame shot={s} priority={i === 0} />
                </div>
              </FadeIn>
            ))}
          </div>
        )}

        {heroShot && (
          <FadeIn delay={0.55} className="mb-20">
            <BrowserFrame shot={heroShot} priority />
          </FadeIn>
        )}

        {project.highlights && (
          <Reveal>
            <dl
              className={`mb-16 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line bg-line ${
                project.highlights.length > 3 ? "md:grid-cols-4" : "md:grid-cols-3"
              }`}
            >
              {project.highlights.map((h) => (
                <div key={h.label} className="bg-surface p-7 text-center">
                  <dt className="sr-only">{h.label}</dt>
                  <dd className="text-ember text-[clamp(2.4rem,5vw,3.5rem)] leading-none font-semibold tracking-[-0.04em]">
                    {h.value}
                  </dd>
                  <dd className="mt-2 text-sm text-muted">{h.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {project.stack.length > 0 && (
          <Block title="Tech stack">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Block>
        )}

        <Block title="The problem">
          <p className="text-[clamp(1.15rem,2vw,1.4rem)] leading-relaxed text-ink/90">{project.problem}</p>
        </Block>

        <Block title="My contributions">
          <ul className="space-y-4">
            {project.contributions.map((c) => (
              <li key={c} className="flex gap-4 text-[17px] leading-relaxed text-muted">
                <span className="mt-3 size-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </Block>

        {moreShots.length > 0 && (
          <section className="border-t border-white/[0.08] py-16">
            <Reveal y={12}>
              <h2 className="mb-10 text-center text-xs font-semibold tracking-[0.22em] text-red uppercase">
                Inside the app
              </h2>
            </Reveal>
            <div className="space-y-16">
              {moreShots.map((s) => (
                <ScrollTilt key={s.src}>
                  <BrowserFrame shot={s} />
                  {s.caption && <p className="mt-5 text-center text-sm text-muted">{s.caption}</p>}
                </ScrollTilt>
              ))}
            </div>
          </section>
        )}

        {project.architecture && (
          <Block title="Architecture">
            <ArchitectureDiagram layers={project.architecture} />
          </Block>
        )}

        {project.challenges && (
          <Block title="Challenges & solutions">
            <div className="space-y-4">
              {project.challenges.map((c) => (
                <SpotlightCard key={c.challenge}>
                  <div className="p-6 sm:p-7">
                    <p className="text-[17px] font-medium">{c.challenge}</p>
                    <p className="mt-3 flex gap-2 text-[15px] leading-relaxed text-muted">
                      <ArrowRightIcon className="mt-1 size-4 shrink-0 text-red" />
                      {c.solution}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </Block>
        )}

        {project.testing && (
          <Block title="Testing & results">
            <ul className="space-y-3">
              {project.testing.map((t) => (
                <li key={t} className="flex gap-3 text-[17px] text-muted">
                  <span className="text-ok" aria-hidden="true">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {project.note && (
          <Block title="Note">
            <p className="text-[17px] leading-relaxed text-muted">{project.note}</p>
          </Block>
        )}

        <Reveal className="border-t border-white/[0.08] pt-10">
          <Link
            href={`/projects/${next.slug}`}
            className="group relative flex items-center justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-8 transition-colors duration-500 hover:border-white/20 sm:p-10"
          >
            <span>
              <span className="block text-sm text-faint">Next project</span>
              <span className="mt-2 block text-[clamp(1.8rem,4vw,2.8rem)] font-semibold tracking-[-0.04em]">
                {next.title}
              </span>
              <span className="mt-1 block text-red-soft">{next.tagline}</span>
            </span>
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ink text-black transition-transform duration-500 group-hover:translate-x-1 group-hover:scale-105">
              <ArrowRightIcon className="size-5" />
            </span>
          </Link>
        </Reveal>
      </Container>
    </PageTransition>
  );
}
