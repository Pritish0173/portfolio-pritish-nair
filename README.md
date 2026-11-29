# Pritish Nair — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS · Motion

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production run: `npm run build` then `npm start`.

## Add your contact email

Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_CONTACT_EMAIL`.
Restart (or rebuild) afterwards. While it is empty, the email buttons and the
message form are hidden and the contact section points to LinkedIn instead.

## Edit content

| What | Where |
| --- | --- |
| All text, links, skills, experience | `data/profile.ts` |
| Profile photo | `assets/profile.jpg` |
| Downloadable résumé | `public/Pritish_Nair_Resume.pdf` |
| Colors and animation keyframes | `app/globals.css` |

## What becomes public

Your phone number appears on the site (`data/profile.ts`), and the résumé PDF
contains your phone number and email address. Remove or replace them if you'd
rather not publish them.

## Deploy to GitHub Pages

Every push to `main` builds a static copy of the site and publishes it
(`.github/workflows/deploy.yml`).

1. In the repository, open **Settings → Pages** and set **Source** to
   **GitHub Actions**.
2. Optional, to show the email buttons: under **Settings → Secrets and variables
   → Actions → Variables**, add `NEXT_PUBLIC_CONTACT_EMAIL`.
3. Push to `main`, or open **Actions → Deploy to GitHub Pages → Run workflow**.

The address is `https://<username>.github.io/<repository>/`. The workflow reads
it from the Pages settings, so a renamed repository or custom domain needs no
code change.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On https://vercel.com choose **Add New → Project** and import the repository.
3. Under **Environment Variables**, add `NEXT_PUBLIC_CONTACT_EMAIL`.
4. Click **Deploy**.

With a custom domain, also set `NEXT_PUBLIC_SITE_URL` (for example
`https://example.com`) so social previews and the sitemap use it, then redeploy.
Any host that runs Node.js 20.9+ also works (`npm run build && npm start`).

## How it's put together

- The hero is server-rendered. Every section below it is a separate chunk,
  loaded when the visitor scrolls near it (`components/LazySection.tsx`).
  Those sections are therefore not part of the initial HTML.
- Navigation links load all sections first, so scrolling lands accurately.
- Animations are reduced for visitors who enable "reduce motion".
- The contact form opens the visitor's email app; there is no server or API key.
