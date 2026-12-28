# EASE — Engineering AI-enabled Software Systems

## Slidev proof of concept

The active Day 1 deck is `slides/day_1/slides.md` (three course-opening slides). The earlier technical material is preserved in `slides/day_1/foundations-draft.md` for later revision. Shared Vue layouts, components, styles, and institutional assets live in `slides/theme/`. Exported artifacts are generated under each day's `export/` directory and ignored by Git. Slidev is the sole authoring workflow; legacy Python helpers have been removed. Existing `lecture.pptx` files remain as historical material pending explicit approval to delete the authored Day 1 deck.

Requires Node.js 22.22+ (tested with 24.22.1). All rendering and export runs locally using open-source packages; no service credentials are required.

```bash
npm ci
npx playwright install chromium
npm run validate -- slides/day_1/slides.md
npm run dev -- slides/day_1/slides.md
npm run screenshots                  # preview server must be running on port 3030
npm run export:html -- slides/day_1/slides.md
npm run export:pdf -- slides/day_1/slides.md
npm run export:pptx -- slides/day_1/slides.md
npm run export:pptx-editable -- slides/day_1/slides.md
node scripts/inspect-exports.mjs
npm run security
```

Omit the day path from an export command to export all authored days (currently only Day 1). Do not create placeholder decks for unconverted days. Citation preparation parses the authoritative daily `references.bib` with Citation.js and fails on unknown keys. Preview one day at a time: its generated bibliography module is shared by the theme.

Review screenshots and contact sheets in `.render/day_1/`; export inspection images and structural reports are in `.render/exports/`. Automated bounds checks detect canvas and content overflow and missing assets/errors; semantic overlaps and diagram quality still require visual review. See `slides/day_1/SLIDEV_REVIEW.md` for the actual review outcome and limitations. The standalone HTML bundles local fonts, assets, JavaScript, and CSS for offline viewing. Image PPTX prioritizes fidelity; editable PPTX can rasterize diagrams and math and requires fonts on the recipient's machine. No extra MCP server or agent skill is configured.

EASE is a PhD course on the methods, principles, and practices of engineering AI-enabled software systems, covering both conventional machine learning and agentic AI.

The course is organized into five days, combining research-driven lectures in the morning with practical sessions based on provided use cases in the afternoon.

| Day | Topic | Morning — Lecture | Afternoon — Practical session |
| --- | --- | --- | --- |
| 1 | Introduction and Requirements Engineering | Foundations of AI-enabled systems; behavioral, uncertainty-aware, and safety requirements. | Elicit, refine, and specify requirements for the use cases. |
| 2 | Architecture and Design | Architectural patterns for ML-enabled and agentic systems; design trade-offs and dependability mechanisms. | Design and compare alternative system architectures. |
| 3 | Testing | Test oracles, test generation, metamorphic testing, robustness, and adversarial testing. | Design and execute tests on the provided implementations and analyze failures. |
| 4 | Verification | Neural network verification, system-level formal verification, and runtime verification. | Formalize properties, apply verification techniques, and assess the resulting guarantees. |
| 5 | DevOps and MLOps | Deployment, monitoring, drift detection, versioning, and continuous assurance. | Analyze the impact of system evolution and devise monitoring and regression testing strategies. |

## Repository organization

- `slides/template_deib.pptx` is the unmodified institutional DEIB PowerPoint template.
- `slides/day_1/` through `slides/day_5/` contain each day's lecture specification and bibliography; authored Slidev decks use `slides.md`.
- `scripts/` contains BibTeX validation, export, rendering, and artifact inspection helpers.
- `AGENTS.md` records the conventions for preparing the scientific content later.
