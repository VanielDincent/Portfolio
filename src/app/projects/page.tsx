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
        <PageHeader title="Projects" />
        <ProjectGrid />
      </Container>
    </PageTransition>
  );
}
