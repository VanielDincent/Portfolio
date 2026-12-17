# Daniel Vincent — Portfolio

Personal portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and Motion.
Black, white and red theme; page changes use React view transitions, and scroll/tab animations use Motion
(all animation respects the visitor's "reduce motion" setting).

## Run locally

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also type-checks)
npm run lint
```

## Edit content

All text lives in two files. Pages read from them, so you rarely need to touch components.

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, intro, links, about, education, skills, experience, leadership |
| `src/data/projects.ts` | Project case studies (problem, contributions, architecture, challenges, testing, links) |

Skills are split into `applied` (used in a project on the site) and `studied` (coursework or familiarity).
Keep that distinction honest; it's what recruiters can verify.

## Add photos

| Photo | Where to put it | Then |
| --- | --- | --- |
| Headshot | `public/images/headshot.jpg` (square, at least 700×700) | Nothing. It appears above your name on the homepage and on the About page after the next build. |
| Project screenshots | `public/images/projects/<slug>/1.png`, `2.png`, … | Add them to that project's `screenshots` list in `src/data/projects.ts`, e.g. `{ src: "/images/projects/maintenance-buddy/1.png", alt: "Dashboard screen" }` |

Strip location data from phone photos before adding them, and don't use screenshots that show real people's data.

## Résumé PDF

`public/Daniel-Vincent-Resume.pdf` is generated from the `/resume` page so the two stay in sync and the PDF has no phone number.
To regenerate after editing content, run the site and print the page (or replace the file with your own PDF, keeping the same name).

```powershell
npm run build; npx next start -p 3123
# in another terminal:
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\public\Daniel-Vincent-Resume.pdf" http://localhost:3123/resume
```

## Contact form

The form opens the visitor's email app with the message pre-filled (no server or API keys).
To receive messages directly, replace the submit handler in `src/components/contact-form.tsx` with a form service or a route handler.

## Deploy (Vercel)

1. Push this folder to a new public GitHub repository.
2. Import the repository at vercel.com → New Project. Defaults work.
3. Add the custom domain (e.g. `danielvincent.dev`) under Project → Settings → Domains, then update `siteUrl` in `src/data/profile.ts`.
