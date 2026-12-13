# Nico Brand portfolio

Next.js (App Router) + TypeScript + Tailwind + Motion. Deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add a new project

1. Make a new file in `content/projects/`, for example `my-new-thing.mdx`. Copy an existing one as a starting point.
2. Fill in the top section (between the `---` lines):
   - `title`, `hook` (one line), `role`, `when`, `status`, `tags`
   - `cover`: path to an image in `public/projects/<slug>/` (leave `""` for no image)
   - `size`: `large`, `wide` or `small` (how big the card is in the grid)
   - `order`: lower numbers show up first
3. Put screenshots in `public/projects/<slug>/` (webp or png).
4. Write the case study below the second `---`.
5. Commit and push. Vercel redeploys on its own.

## Edit your info

- Name, email, links: `src/content/site.ts`
- Experience, clubs, skills, "currently building": `src/content/profile.ts`
- Resume: replace `public/resume.pdf`
