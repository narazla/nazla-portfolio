# Nazla Azzahra Portfolio

Personal portfolio website: a ring binder that opens on scroll, a steel board of tech stack magnets, project folders with their own detail pages, and a receipt with contact links. Built as a static site with vanilla HTML, CSS, and JavaScript. No build step is needed for the current design.

Live site: [nazlaazzahra.my.id](https://nazlaazzahra.my.id/)

## Structure

```text
index.html               The whole site (home and project detail pages)
css/site.css             All styles, grouped by section
js/site.js               Project content, binder, dragging, detail pages, receipt
js/icons.js              Tech logos
assets/site/img/         Screenshots, lily, gems, rings, resume preview
assets/site/tex/         Paper, steel, magnet, paperclip
assets/site/font/        Gloock, Inter Tight, Nothing You Could Do
assets/resume/           Resume PDF
assets/og-image.png      Link preview image (1200 x 630)
about.html, project.html Redirects, so old links keep working
```

Files from the previous design (dist/, input.css, fonts/, assets/cover, assets/project, assets/stars, js/main.js, js/about.js, js/project.js, js/projects.js) are no longer used by the site.

## Run it locally

```bash
npx serve
```

## Common edits

- **Project text, links, or screenshots**: edit the `P` list in `js/site.js`. Each entry fills both the folder on the home page and its detail page (`/#id`).
- **All works page** (`/#all`): the order is the `ORDER` list in `js/site.js`. New projects need an entry in `P` and their id in `ORDER`.
- **Tech stack**: edit `STACK` in `js/site.js`. Logos come from `js/icons.js`.
- **Work, education, and intro text**: edit `index.html`.
- **Resume**: replace `assets/resume/Nazla-Azzahra-Resume.pdf` and the preview image `assets/site/img/resume.webp`.
- **Gems**: edit `GEM` in `js/site.js`. Each row is sprite, left %, top %, size, angle.

## Deploy

Vercel deploys every push to `main`.
