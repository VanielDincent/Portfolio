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
        <PageHeader title="Technical skills" />
        <SkillsExplorer />
      </Container>
    </PageTransition>
  );
}
