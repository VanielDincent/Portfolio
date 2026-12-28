import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DownloadIcon } from "@/components/icons";
import { FadeIn } from "@/components/motion";
import { PageTransition } from "@/components/page-transition";
import { PrintButton } from "@/components/print-button";
import { ButtonA, Container, Eyebrow } from "@/components/ui";
import { education, experience, leadership, profile } from "@/data/profile";
import { getProject, resumeProjectSlugs } from "@/data/projects";
import { hasResumePdf } from "@/lib/resume";

export const metadata: Metadata = { title: "Résumé", description: `Résumé of ${profile.name}.` };

function H({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-8 mb-3 border-b border-line pb-1.5 text-xs font-semibold tracking-[0.2em] text-red uppercase print:mt-4 print:mb-1.5">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  const pdf = hasResumePdf();
  const resumeProjects = resumeProjectSlugs.map((s) => getProject(s)!).filter(Boolean);
  const resumeCoursework = [
    "Software Testing",
    "Software Design and Architecture",
    "Database Management",
    "Information Security",
    "Operating Systems",
    "Data Communications and Networking",
    "Algorithms",
    "Data Structures",
  ];
  const skillLines = [
    { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML/CSS", "Java", "C", "C++"] },
    {
      label: "Frameworks & data",
      items: ["React Native", "Expo", "Node.js", "Express", "Supabase (PostgreSQL)", "SQL Server", "SQLite", "Pydantic", "Claude API"],
    },
    { label: "Tools", items: ["Git/GitHub", "Docker", "VS Code", "Vercel", "Playwright", "pytest", "JUnit 5", "Python unittest"] },
    {
      label: "Security & practices",
      items: ["Input validation", "Content Security Policy", "parameterized SQL", "automated testing", "bug reproduction", "debugging"],
    },
  ];
  const siteHost = profile.siteUrl.replace(/^https?:\/\//, "");

  return (
    <PageTransition>
      <Container className="max-w-4xl">
        <div className="no-print flex flex-col gap-6 pt-20 pb-10 sm:flex-row sm:items-end sm:justify-between sm:pt-28">
          <FadeIn>
            <Eyebrow>Résumé</Eyebrow>
            <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.5rem)] leading-none font-semibold tracking-[-0.05em]">
              <span className="text-chrome">One page. All signal.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2} className="flex flex-wrap gap-3">
            {pdf && (
              <ButtonA href={profile.resumePdf} download>
                <DownloadIcon /> Download PDF
              </ButtonA>
            )}
            <PrintButton />
          </FadeIn>
        </div>

        <article className="print-plain rounded-[28px] border border-line bg-surface p-7 text-[15px] leading-relaxed sm:p-12 print:rounded-none print:border-0 print:p-0">
            <header className="text-center">
              <h1 className="text-3xl font-semibold tracking-tight print:text-[20pt]">{profile.name}</h1>
              <p className="mt-2 text-muted">
                {profile.location} · {profile.email}
              </p>
              <p className="text-muted">
                {siteHost} · github.com/VanielDincent · linkedin.com/in/daniel-vincent-1428312b3
              </p>
            </header>

            <H>Education</H>
            <div className="flex justify-between gap-4">
              <p className="font-medium">{education.school}</p>
              <p className="shrink-0 text-muted">{education.graduation}</p>
            </div>
            <p className="text-muted">
              {education.degree}, concentrations in {education.concentration} · {education.minor}
            </p>
            <p className="mt-1 text-muted">Relevant coursework: {resumeCoursework.join(", ")}</p>

            <H>Technical skills</H>
            <ul className="space-y-1">
              {skillLines.map((g) => (
                <li key={g.label} className="text-muted">
                  <span className="font-medium text-ink">{g.label}:</span> {g.items.join(", ")}
                </li>
              ))}
            </ul>

            <H>Projects</H>
            <div className="space-y-4 print:space-y-2">
              {resumeProjects.map((p) => (
                <div key={p.slug}>
                  <p>
                    <span className="font-medium">{p.title}</span>
                    <span className="text-muted">
                      {" "}
                      | {(p.resumeStack ?? p.stack.slice(0, 4)).join(", ")} | {p.resumeKind ?? p.kind}
                    </span>
                  </p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-muted">
                    {(p.resumeBullets ?? p.contributions.slice(0, 3)).map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <H>Experience</H>
            <div className="space-y-4 print:space-y-2">
              {experience.map((r) => (
                <div key={r.title}>
                  <div className="flex justify-between gap-4">
                    <p>
                      <span className="font-medium">{r.title}</span>
                      <span className="text-muted"> | {r.org.replace(" · ", ", ")}</span>
                    </p>
                    <p className="shrink-0 text-muted">{r.dates}</p>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-muted">
                    {(r.resumePoints ?? r.points).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <H>Leadership</H>
            <div className="space-y-4 print:space-y-2">
              {leadership.map((r) => (
                <div key={r.title}>
                  <div className="flex justify-between gap-4">
                    <p>
                      <span className="font-medium">{r.title}</span>
                      <span className="text-muted"> | {r.org.replace(" · ", ", ")}</span>
                    </p>
                    <p className="shrink-0 text-muted">{r.dates}</p>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-muted">
                    {(r.resumePoints ?? r.points.slice(0, 1)).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-3 text-muted">
              <span className="font-medium text-ink">Hardware:</span> Build and troubleshoot custom PCs: component
              compatibility, BIOS configuration, OS and driver installs, boot and performance tuning.
            </p>
          </article>
      </Container>
    </PageTransition>
  );
}
