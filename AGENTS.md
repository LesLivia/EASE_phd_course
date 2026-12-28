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
- Keep generated, editable PowerPoint presentations at `slides/day_N/lecture.pptx` under version control.
- Keep reusable, lecture-agnostic automation in `scripts/`.
- Keep downloaded papers, virtual environments, caches, and rendering output out of version control according to `.gitignore`.
- The initial day files are scaffolds: do not add scientific papers or lecture content until the relevant specification and bibliography have been prepared.
