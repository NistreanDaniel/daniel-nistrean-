# Nistrean Daniel · CV website

A one-page CV site in English and Romanian, built with Next.js, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en
npm run build      # production build (type check included)
```

## Edit content

| What | Where |
|---|---|
| Email, LinkedIn, phone, CV link, site URL | `content/profile.ts` |
| English text | `content/en.ts` |
| Romanian text | `content/ro.ts` |

The phone number is hidden by default. Set `phone` in `content/profile.ts` to show it.

## Add the CV PDF

Copy your CV to `public/cv/Nistrean-Daniel-CV.pdf`. The "Download CV" buttons link there.

## Add app screenshots

Put images (`.png`, `.jpg`, `.webp`) into the project's folder:

```
public/projects/mymorhen/
public/projects/mycar/
public/projects/voice-analyzer/
```

They're shown in file-name order, so name them `01.png`, `02.png`, … No code changes needed. Until a folder has images, the site shows a "Screenshots coming soon" placeholder.

Tip: the gallery uses a phone shape (about 9:19.5), so plain iPhone screenshots fit best.

To add a new project, add an item to `projects.items` in both `content/en.ts` and `content/ro.ts` and create `public/projects/<slug>/`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project**, import the repository and click **Deploy** (no settings needed).
3. Set `siteUrl` in `content/profile.ts` to the final URL (or custom domain) so link previews work, then push again.

Every push to `main` redeploys the site automatically.
