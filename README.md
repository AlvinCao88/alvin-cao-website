# alvincao.com

Next.js site. All content lives in this repo; pushing to `main` publishes it.

```bash
npm install
npm run dev     # http://localhost:3000, drafts included
npm run lint
npm run build
```

## Add a project

Create `content/projects/my-project.md`. The filename becomes the URL.

```yaml
---
title: My Project
summary: One or two sentences for the card.
year: 2026
# Everything below is optional
tech: [TypeScript, React]
image: /projects/my-project.png # file goes in public/projects/
imageFit: contain # contain for logos, phone for phone screenshots; leave out otherwise
github: https://github.com/...
devpost: https://devpost.com/...
demo: https://...
award: 1st place
featured: true # show on the homepage
order: 1 # position among featured projects
---
```

Text below the second `---` is optional. If present, the project gets its own page.

## Write a blog post

Copy `content/blog/my-first-post.md`, rename it and edit it. Posts with
`draft: true` only show up in `npm run dev`; remove that line to publish.

## Add photos

```bash
npm run photos -- ~/Pictures/barcelona "Barcelona Trip"
```

This resizes the photos, removes metadata such as GPS location, and adds them to
the album. Edit `content/photos.json` to change dates, descriptions (`alt`) or
add a `caption`. iPhone HEIC photos need exporting as JPEG first.

Photos appears in the navigation once there is an album. The homepage shows the
three newest blog posts.

## Edit the homepage

| What | File |
| --- | --- |
| Typing titles | `src/data/titles.ts` |
| Experience | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Hobbies | `src/data/hobbies.ts` |
| Resume | `public/resume.pdf` |
