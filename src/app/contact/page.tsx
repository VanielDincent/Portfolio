import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ArrowRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { Reveal, SpotlightCard } from "@/components/motion";
import { PageTransition } from "@/components/page-transition";
import { Container, PageHeader } from "@/components/ui";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "Contact", description: `Contact ${profile.name}.` };

export default function ContactPage() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
    { label: "LinkedIn", value: "Daniel Vincent", href: profile.links.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", value: "VanielDincent", href: profile.links.github, Icon: GitHubIcon },
  ];

  return (
    <PageTransition>
      <Container>
        <PageHeader
          eyebrow="Contact"
          title="Let's talk."
          lead="I'm looking for new-grad software engineering and IT opportunities starting after May 2027. Recruiters and hiring managers are always welcome."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">
          <Reveal>
            <div className="rounded-[28px] border border-line bg-surface p-7 sm:p-10">
              <h2 className="mb-6 text-2xl font-semibold tracking-tight">Send a message</h2>
              <ContactForm />
            </div>
          </Reveal>
          <ul className="space-y-3">
            {links.map(({ label, value, href, Icon }, i) => (
              <li key={label}>
                <Reveal delay={0.1 + i * 0.08}>
                  <SpotlightCard>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-5 p-6"
                    >
                      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-red">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold tracking-[0.18em] text-faint uppercase">{label}</span>
                        <span className="mt-1 block truncate text-[15px]">{value}</span>
                      </span>
                      <ArrowRightIcon className="size-4 text-faint transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:text-ink" />
                    </a>
                  </SpotlightCard>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </PageTransition>
  );
}
