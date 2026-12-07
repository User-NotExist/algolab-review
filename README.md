# AlgoLab Final — study site

A Next.js (App Router) + Bun site with the 38 past Algorithm Lab final-exam tasks
(fin59 to fin68) and a C++ cheat sheet.

- `/` — overview of the 7 patterns
- `/problems` — searchable, filterable list; progress saved in the browser (localStorage)
- `/problems/[id]` — task statement, samples (with copy buttons), hint, pitfalls and the tested C++ solution
- `/cheatsheet` — pattern finder, limits table, C++ templates, STL reference, pitfalls (print-friendly)

Every page is static. Syntax highlighting runs at build time (highlight.js), so pages ship no highlighter JS.

## Run locally

```bash
bun install
bun run dev          # http://localhost:3000
```

## Production build

```bash
bun run build
bun run start        # serves on port 3000
```

## Deploy

- **Vercel**: import the repo. Vercel detects `bun.lock` and uses Bun; framework preset = Next.js. No settings needed.
- **Static hosting** (GitHub Pages, Netlify, Cloudflare Pages, any web server):
  ```bash
  STATIC_EXPORT=1 bun run build   # writes the site to ./out
  ```
  Upload `out/`. (For GitHub Pages under a sub-path, also set `basePath` in `next.config.ts`.)
- **Docker**: `docker compose up --build` (or `docker build -t algolab-final . && docker run -p 3000:3000 algolab-final`). Set `PORT` to publish on another host port.

## Check the solutions

```bash
bun run check:samples   # compiles every solution with g++ and runs all 76 samples
```

## Editing content

- Tasks: `lib/problems.ts` (statement, key ideas, pitfalls, samples, code). Plain `.cpp` copies are in `solutions/`.
- Cheat sheet: `lib/cheatsheet.ts`.
- Pattern names and blurbs: `lib/topics.ts`.
