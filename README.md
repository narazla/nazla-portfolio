# Nazla Azzahra — Portfolio

Personal portfolio website showcasing selected software projects, built as a static site with vanilla HTML, JavaScript, and Tailwind CSS.

🔗 Live site: [nazlaazzahra.my.id](https://nazlaazzahra.my.id/)

## Tech Stack

- HTML + vanilla JavaScript
- Tailwind CSS (compiled via Tailwind CLI)

## Project Structure

```text
nazla-portfolio/
├── index.html              # Home page
├── about.html               # About page
├── project.html              # Project detail page (renders based on ?id=<slug>)
├── input.css                  # Tailwind entry point
├── dist/
│   └── output.css              # Compiled Tailwind CSS
├── js/
│   ├── main.js                  # Home page animations/interactions
│   ├── about.js                 # About page logic
│   ├── project.js               # Renders project.html from projects.js data
│   └── projects.js              # All project data (content, tech, links, slides)
├── assets/
│   ├── cover/                   # Cover images for the home page grid
│   ├── project/<slug>/           # Per-project cover + screenshots
│   ├── fonts/                    # Custom display/body fonts
│   └── resume/                   # Downloadable resume (PDF)
└── tailwind.config.js, postcss.config.js
```

## Local Setup

### Prerequisites

- Node.js and npm
- [VS Code Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) (recommended), or any static file server

### Install dependencies

```bash
npm install
```

### Run Tailwind in watch mode

```bash
npm run dev
```

This recompiles `dist/output.css` whenever a class is added or changed.

### Serve the site

With VS Code Live Server: right-click `index.html` → **Open with Live Server**.

Alternatively, using `serve`:

```bash
npx serve --no-clean-urls
```

> The `--no-clean-urls` flag is required — without it, query strings (e.g. `?id=<slug>`) used by `project.html` get stripped, breaking project detail pages.

### Build for production

```bash
npm run build
```

## Adding a New Project

1. Create a folder at `assets/project/<slug>/`.
2. Add `cover.png` and screenshots (e.g. `01-web.png`, `02-mobile.png`).
3. Add a matching cover image to `assets/cover/` for the home page grid.
4. Add a new entry to the `PROJECTS` array in `js/projects.js`.
5. Add a corresponding card in `index.html` under the `#works` section.

Field details and image naming conventions are documented as comments in `js/projects.js`.