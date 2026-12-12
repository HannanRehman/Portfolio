# Hannan Rehman: portfolio website

Next.js (static export) portfolio. All text lives in `app/content.ts`; edit that file to change services, projects, experience or contact details. Images go in `public/work/`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # checks everything builds, output in out/
```

## Deploy to Vercel (free Hobby plan)

1. Create a GitHub repository named `portfolio` (public is fine) and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Portfolio website"
   git branch -M main
   git remote add origin https://github.com/HannanRehman/portfolio.git
   git push -u origin main
   ```
2. Sign in at https://vercel.com with GitHub → **Add New → Project** → import the repository → **Deploy**. No settings need changing.
3. In the project's **Settings → Domains**, rename the address to `hannanrehman.vercel.app` (or whatever is free), then put that address in `site.url` in `app/content.ts` and push again.
4. Every later `git push` redeploys the site automatically.

A custom domain (e.g. hannanrehman.dev, about $10–15/year) can be added in the same Domains screen and looks more professional on Google and in proposals.
