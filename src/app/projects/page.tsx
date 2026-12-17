import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ProjectGrid } from "@/components/project-grid";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software projects and technical case studies by Daniel Vincent.",
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <Container>
        <PageHeader
          eyebrow="Projects"
          title="Things I've built."
          lead="Each project opens a case study: the problem, what I contributed, how it's put together, and what I'd point to in an interview."
        />
        <ProjectGrid />
      </Container>
    </PageTransition>
  );
}
