# EASE repository conventions

This repository supports a five-day PhD course on Engineering AI-enabled Software Systems.

## Lecture preparation

- Use the corresponding day's `README.md` as the lecture specification and `references.bib` as the authoritative bibliography.
- Retrieve and inspect every referenced scientific paper before preparing slides. Explicitly report inaccessible sources in the day's documentation.
- Ground technical content in the scientific literature. Preserve original terminology and accurately represent contributions, assumptions, and limitations.
- Never fabricate references, scientific claims, or experimental results.
- Include citations on relevant slides and a concluding bibliography.
- Maintain an academic style appropriate for a PhD-level course. Prioritize technical depth, meaningful diagrams, concrete examples, and critical discussion over generic introductory material.
- Avoid decorative graphics, excessive text, and unnecessary stylistic embellishments.
- Render and visually inspect presentations after creation or modification, checking for clipping, overflow, alignment, and consistency with the template.
- Do not commit copyrighted reading material. Bibliographic entries should include DOIs and links to openly accessible versions whenever available.

## Files and tooling

- Preserve `slides/template_deib.pptx` byte-for-byte; never edit it in place.
- Keep authored sources under version control; generate HTML, PDF, and PowerPoint exports in `slides/day_N/export/`, ignored by Git.
- Keep reusable, lecture-agnostic automation in `scripts/`.
- Keep downloaded papers, virtual environments, caches, and rendering output out of version control according to `.gitignore`.
- The initial day files are scaffolds: do not add scientific papers or lecture content until the relevant specification and bibliography have been prepared.

## Slidev authoring conventions

- Markdown, Vue components, CSS, local assets, and diagram source are the source of truth. Treat exported HTML, PDF, PNG, and PPTX files as generated artifacts.
- Keep each day in `slides/day_N/` with `slides.md`, `README.md`, and authoritative `references.bib`. Shared theme files belong under `slides/theme/`.
- Use only local assets and pinned dependencies for reproducible offline presentation. Do not rely on paid services, runtime remote APIs, or external fonts/images.
- Use the actual DEIB identity: white canvas, navy `#102C53`, blue `#5094B2`, pale blues, local Manrope, and the institutional footer/logo extracted from the provided template. Preserve `slides/template_deib.pptx` unchanged.
- Prefer semantic layouts, CSS Grid/Flexbox, SVG/Mermaid diagrams, concise labels, and speaker notes for supplementary explanation. Avoid decorative cards, icons, animation, and absolute positioning unless a diagram requires it.
- Keep claims and citations connected to `references.bib`. Cite slides with BibTeX keys and generate reference slides from those entries. Run citation validation; unresolved keys fail validation. Do not hand-maintain a separate bibliography.
- Use source-grounded terminology. Do not fabricate references, claims, assumptions, or results. Clearly label illustrative examples and distinguish reported evidence from interpretation.
- Before delivery, run validation, render every slide at a fixed viewport, create individual screenshots and a contact sheet, inspect them visually, correct layout issues, and repeat. Check errors, missing local assets, overflow, clipping, overlap, citations, and readability.
- Inspect HTML/browser, PDF, image PPTX, and editable PPTX outputs separately. Editable PPTX may rasterize unsupported SVG/Mermaid, math, canvas, iframe, video, or advanced CSS; report what remains images and any visual differences. Successful export alone is not proof of visual quality.
- Use Slidev's official documentation for syntax, layout, component, and export behavior. Do not configure MCP or install third-party agent skills unless explicitly requested.
