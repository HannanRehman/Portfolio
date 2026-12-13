# Hannan Rehman: portfolio website

Live at https://hannan-rehman.vercel.app. Built on the [Magic UI portfolio template](https://github.com/dillionverma/portfolio) by Dillion Verma (MIT licence, see LICENSE).

All content lives in `src/data/resume.tsx`: services, projects, experience, education, skills and contact details. Project screenshots are in `public/projects/`. The clickable applicant portal demo is `public/demo/applicant-portal/index.html`.

To add your photo: save it as `public/me.jpg` and set `avatarUrl: "/me.jpg"` in `src/data/resume.tsx`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Every push to `main` on GitHub deploys to Vercel automatically.
