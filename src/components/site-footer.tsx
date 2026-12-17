import Link from "next/link";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { nav } from "@/data/nav";
import { Container } from "./ui";

export function SocialLinks({ className = "" }: { className?: string }) {
  const items = [
    { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
  ];
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/12 text-muted transition-[color,border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/5 hover:text-ink"
            aria-label={label}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Cached so the year is fixed at build time (required by Cache Components).
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="no-print mt-32 border-t border-white/[0.08]">
      <Container className="py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[17px] font-semibold tracking-tight">
              {profile.initials}
              <span className="text-red">.</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-faint">
              {profile.name} · Computer Science, Austin Peay State University · {profile.graduation}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-muted transition-colors hover:text-ink">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.08] pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {profile.name}. Designed and built with Next.js, TypeScript, Tailwind CSS and Motion.
          </p>
          <SocialLinks />
        </div>
      </Container>
    </footer>
  );
}
