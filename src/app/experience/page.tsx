import type { Metadata } from "next";
import { ExperienceTabs } from "@/components/experience-tabs";
import { PageTransition } from "@/components/page-transition";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional and leadership experience of Daniel Vincent.",
};

export default function ExperiencePage() {
  return (
    <PageTransition>
      <Container className="max-w-4xl">
        <PageHeader
          eyebrow="Experience"
          title="Leadership that carries into engineering."
          lead="Documenting incidents, representing my peers and guiding incoming students and families taught me to communicate clearly, prioritize under pressure and keep a team moving."
        />
        <ExperienceTabs />
      </Container>
    </PageTransition>
  );
}
