# EASE — Engineering AI-enabled Software Systems

A five-day PhD course combining research-led lectures with practical work on AI-enabled and agentic software systems.

| Day | Course schedule | Slides |
|---|---|---|
| 1 | Foundations and requirements engineering | [PDF slides](slides/day_1/day-1-slides.pdf) |
| 2 | Architecture and design | Not yet available |
| 3 | Testing | [PDF slides](slides/day_3/day-3-slides.pdf) |
| 4 | Formal verification | [PDF slides](slides/day_4/day-4-slides.pdf) |
| 5 | DevOps and MLOps | Not yet available |

The available PDFs are snapshots of work in progress. Slidev sources and each day’s README describe their current scope.

## Local setup

Use Node.js 24 and npm. In the WebStormProjects working copy, a local Node.js installation is available in the ignored `.toolchain/` directory. Activate it in each terminal session:

```sh
export PATH="$PWD/.toolchain/node/bin:$PATH"
npm run validate:all
```

Run these commands from the repository root. To preview a deck, first prepare its bibliography and then start Slidev, for example:

```sh
npm run validate -- slides/day_4/slides.md
npm run dev -- slides/day_4/slides.md
```

The local toolchain and `node_modules/` are not tracked by Git. On a fresh machine, install Node.js 24 and run `npm ci`; Playwright also needs its matching Chromium browser (`npx playwright install chromium` if it is not already available). The bibliography preparation is per day, so preview or export one day at a time.

To refresh the available PDFs, run `npm run export:pdf`. Each PDF is generated in its day’s ignored `export/` directory and copied to the linked, Git-visible snapshot alongside `slides.md`.
