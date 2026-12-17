import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CpuIcon,
  DownloadIcon,
  GaugeIcon,
  GitHubIcon,
  LinkIcon,
  MonitorIcon,
  SearchIcon,
  SlidersIcon,
} from "@/components/icons";
import { BrowserFrame } from "@/components/browser-frame";
import {
  CountUp,
  FadeIn,
  HeroParallax,
  HeroWords,
  Marquee,
  Reveal,
  ScrollTilt,
  ScrollWords,
  SpotlightCard,
} from "@/components/motion";
import { PageTransition } from "@/components/page-transition";
import { ProjectCard } from "@/components/project-card";
import { SocialLinks } from "@/components/site-footer";
import { ButtonA, ButtonLink, Container, Eyebrow, SectionHeading, StatusBadge } from "@/components/ui";
import { about, hardware, leadership, experience, profile, skills, stats } from "@/data/profile";
import { getProject, projects } from "@/data/projects";
import { hasPhoto, hasResumePdf } from "@/lib/resume";

const hardwareIcons = [SearchIcon, CpuIcon, SlidersIcon, MonitorIcon, LinkIcon, GaugeIcon];

export default function Home() {
  const flagship = getProject("learn2day")!;
  const others = projects.filter((p) => p.slug !== "learn2day" && p.slug !== "cyber-center-website");
  const applied = skills.flatMap((g) => g.applied);
  const half = Math.ceil(applied.length / 2);
  const people = [...experience.slice(0, 1), ...leadership.slice(0, 2)];
  const pdf = hasResumePdf();
  const photo = hasPhoto();

  return (
    <PageTransition>
      {/* ───────────── Hero ───────────── */}
      <HeroParallax className="isolate">
        <Container className="relative flex min-h-[calc(100svh-3.5rem)] flex-col items-center justify-center py-24 text-center">
          {photo && (
            <FadeIn className="mb-10">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={176}
                height={176}
                priority
                className="size-28 rounded-full border border-white/15 object-cover shadow-[0_0_60px_-10px_rgb(255_59_48/0.6)] sm:size-36"
              />
            </FadeIn>
          )}
          <FadeIn>
            <Eyebrow>{profile.headline}</Eyebrow>
          </FadeIn>
          <h1 className="mt-6 text-[clamp(3.4rem,11vw,9.5rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
            <HeroWords text="Daniel Vincent." wordClassName="text-chrome" delay={0.1} stagger={0.12} />
          </h1>
          <FadeIn delay={0.45}>
            <p className="mx-auto mt-8 max-w-2xl text-[clamp(1.15rem,2.2vw,1.5rem)] leading-snug text-muted text-pretty">
              I build practical software, test it properly, and troubleshoot it all the way down to the hardware.
            </p>
          </FadeIn>
          <FadeIn delay={0.6} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/projects">
              View projects <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            {pdf ? (
              <ButtonA href={profile.resumePdf} download variant="ghost">
                <DownloadIcon /> Download résumé
              </ButtonA>
            ) : (
              <ButtonLink href="/resume" variant="ghost">
                View résumé
              </ButtonLink>
            )}
          </FadeIn>
          <FadeIn delay={0.75} className="mt-8 flex flex-col items-center gap-6">
            <p className="text-sm text-faint text-balance">
              <span className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-ok align-middle" aria-hidden="true" />
              Graduating {profile.graduation} · Open to new-grad SWE & IT roles
            </p>
            <SocialLinks />
          </FadeIn>
          <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block" aria-hidden="true">
            <div className="flex h-9 w-5 justify-center rounded-full border border-white/20 pt-2">
              <span className="animate-scroll-cue block h-1.5 w-1 rounded-full bg-white/70" />
            </div>
          </div>
        </Container>
      </HeroParallax>

      {/* ───────────── Statement ───────────── */}
      <section className="py-28 sm:py-40">
        <Container>
          <ScrollWords
            text="From React Native screens to SQL schemas to BIOS settings, I like knowing how every layer works and fixing it when it doesn't."
            accent={["React", "Native", "SQL", "BIOS"]}
            className="mx-auto max-w-5xl text-center text-[clamp(1.9rem,4.6vw,3.9rem)] leading-[1.12] font-semibold tracking-[-0.035em] text-balance"
          />
        </Container>
      </section>

      {/* ───────────── Numbers ───────────── */}
      <section className="pb-28 sm:pb-36">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-ember text-[clamp(3rem,7vw,5.5rem)] leading-none font-semibold tracking-[-0.05em]">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
                <dd className="mt-3 max-w-[16rem] text-[15px] leading-snug text-muted">{s.label}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* ───────────── Flagship ───────────── */}
      <section className="pb-28 sm:pb-36">
        <Container>
          <Reveal>
            <SpotlightCard className="rounded-[36px]">
              <div className="relative grid gap-12 p-8 sm:p-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:p-16">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(255_59_48/0.28),transparent_70%)] blur-2xl"
                />
                <div className="relative">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-red px-3 py-1 text-xs font-semibold tracking-wide text-white">
                      Flagship
                    </span>
                    <StatusBadge status={flagship.status} />
                  </div>
                  <h2 className="mt-6 text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.05em]">
                    <span className="text-chrome">{flagship.title}</span>
                  </h2>
                  <p className="mt-4 text-xl text-red-soft">{flagship.tagline}</p>
                  <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">{flagship.summary}</p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <ButtonLink href={`/projects/${flagship.slug}`} variant="secondary" className="relative z-10">
                      Explore the case study <ArrowRightIcon />
                    </ButtonLink>
                    {flagship.repo && (
                      <ButtonA
                        href={flagship.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="ghost"
                        className="relative z-10"
                      >
                        <GitHubIcon /> Source
                      </ButtonA>
                    )}
                  </div>
                </div>

                <div className="relative grid grid-cols-2 gap-3">
                  {flagship.highlights?.map((h, i) => (
                    <Reveal key={h.label} delay={0.1 + i * 0.08}>
                      <div className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-sm">
                        <p className="text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-semibold tracking-[-0.04em]">
                          {h.value}
                        </p>
                        <p className="mt-2 text-sm text-muted">{h.label}</p>
                      </div>
                    </Reveal>
                  ))}
                  <Reveal delay={0.45} className="col-span-2">
                    <div className="flex flex-wrap gap-2 rounded-3xl border border-white/10 bg-black/40 p-5">
                      {["Software Engineering", "IT", "Cybersecurity"].map((t) => (
                        <span key={t} className="rounded-full bg-white/[0.06] px-3.5 py-1.5 text-sm text-ink">
                          {t}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>
              {flagship.screenshots?.[0] && (
                <div className="relative px-5 pb-6 sm:px-14 sm:pb-14 lg:px-16">
                  <ScrollTilt>
                    <BrowserFrame shot={flagship.screenshots[0]} sizes="(min-width: 1152px) 1024px, 100vw" />
                  </ScrollTilt>
                </div>
              )}
            </SpotlightCard>
          </Reveal>
        </Container>
      </section>

      {/* ───────────── More projects ───────────── */}
      <section className="pb-28 sm:pb-36">
        <Container>
          <SectionHeading
            eyebrow="Projects"
            title={
              <>
                Built, tested, <span className="text-faint">and shipped with a team.</span>
              </>
            }
            action={
              <Link
                href="/projects"
                className="group inline-flex items-center gap-1.5 text-[15px] text-muted transition-colors hover:text-ink"
              >
                All projects <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            {others.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.1} className="h-full">
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────── Hardware ───────────── */}
      <section className="relative overflow-hidden border-y border-white/[0.06] bg-surface py-28 sm:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-60 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_59_48/0.16),transparent_70%)] blur-2xl"
        />
        <Container className="relative">
          <SectionHeading eyebrow="Beyond the code" title={hardware.title} lead={hardware.lead} center />
          <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {hardware.items.map((item, i) => {
              const Icon = hardwareIcons[i];
              return (
                <Reveal key={item.title} delay={(i % 3) * 0.08} y={16} className="h-full">
                  <div className="group h-full bg-surface p-8 transition-colors duration-500 hover:bg-surface-2">
                    <Icon className="size-7 text-red transition-transform duration-500 group-hover:scale-110" />
                    <h3 className="mt-5 text-lg font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────────── Skills ribbon ───────────── */}
      <section className="py-28 sm:py-36">
        <Container>
          <SectionHeading
            eyebrow="Toolkit"
            title="Tools I've actually shipped with."
            center
            lead="Every technology below appears in a project or hands-on work on this site."
          />
        </Container>
        <div className="space-y-3">
          <Marquee items={applied.slice(0, half)} duration={50} />
          <Marquee items={applied.slice(half)} duration={55} reverse />
        </div>
        <Reveal className="mt-12 text-center">
          <Link
            href="/skills"
            className="group inline-flex items-center gap-1.5 text-[15px] text-red-soft transition-colors hover:text-red"
          >
            Full skills breakdown <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </section>

      {/* ───────────── Leadership ───────────── */}
      <section className="pb-28 sm:pb-36">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title={
              <>
                Leads people, <span className="text-faint">not just pull requests.</span>
              </>
            }
            action={
              <Link
                href="/experience"
                className="group inline-flex items-center gap-1.5 text-[15px] text-muted transition-colors hover:text-ink"
              >
                Full experience <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-3">
            {people.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08} className="h-full">
                <SpotlightCard className="h-full">
                  <div className="p-7 sm:p-8">
                    <p className="text-[13px] text-faint">{r.dates}</p>
                    <h3 className="mt-4 text-xl font-semibold tracking-tight">{r.title}</h3>
                    <p className="mt-1 text-sm text-red-soft">{r.org}</p>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">{r.points[0]}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────── Direction ───────────── */}
      <section className="pb-28 sm:pb-36">
        <Container>
          <SectionHeading eyebrow="Where I'm headed" title="Three paths. One foundation." />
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
        </Container>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section>
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[36px] border border-line bg-surface px-8 py-20 text-center sm:py-28">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-1/2 mx-auto h-full w-3/4 rounded-full bg-[radial-gradient(closest-side,rgb(255_59_48/0.35),transparent_70%)] blur-2xl"
              />
              <h2 className="relative text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.05em]">
                <span className="text-chrome">Let&apos;s build</span>
                <br />
                <span className="text-ember">something great.</span>
              </h2>
              <p className="relative mx-auto mt-6 max-w-lg text-lg text-muted">
                Hiring for a new-grad software engineering or IT role? I&apos;d love to talk.
              </p>
              <div className="relative mt-10 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/contact">
                  Get in touch <ArrowRightIcon />
                </ButtonLink>
                <ButtonLink href="/about" variant="ghost">
                  More about me
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </PageTransition>
  );
}
