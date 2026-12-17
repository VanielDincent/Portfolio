import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { SkillsExplorer } from "@/components/skills-explorer";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Technical Skills",
  description: "Languages, frameworks, tools and hardware skills Daniel Vincent has used in projects or studied in coursework.",
};

export default function SkillsPage() {
  return (
    <PageTransition>
      <Container>
        <PageHeader
          eyebrow="Technical skills"
          title="What I've used. What I've studied."
          lead="Split by evidence, not by percentages. Red means I've applied it in a project or hands-on work on this site."
        />
        <SkillsExplorer />
      </Container>
    </PageTransition>
  );
}
