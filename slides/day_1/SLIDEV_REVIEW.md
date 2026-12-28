# Slidev proof-of-concept review

The 10-slide demonstration is `slides.md`; the README specification and BibTeX are retained. The demo samples the foundations narrative rather than replacing the full 40-minute section. The legacy lecture PowerPoint remains historical material, pending approval to delete its authored content.

## Verified

- Slidev 53.5.2, Playwright 1.58.2, local Manrope, and a committed npm lockfile. No skill or extra MCP configuration remains. Slidev itself exposes a built-in MCP endpoint while its development server is running; no Codex connection was configured.
- Original template SHA-256: `542c24a39be61a20131d43c499ad5d36b331150a129762a780325114824acf98`.
- Four cited BibTeX entries resolve through Citation.js. Reference metadata is generated, not manually duplicated.
- All ten slides captured at a 1600×900 browser viewport. The final automated report has zero page/resource errors and zero detected canvas/content overflow issues. Initial separator parsing and agent-diagram crowding were corrected and validation repeated. Headless wake-lock requests were disabled in the review browser.
- Browser contact sheet and exported PDF page contact sheet were visually inspected. Titles, columns, math, table rows, and footer align consistently; the diagram now clears the footer. The exported PDF contains ten pages.
- Standalone HTML opens using `file://` with HTTP/HTTPS requests blocked. Local fonts and diagrams remain present.
- The offline HTML cover and contact sheet of all ten image-PPTX background images were also visually inspected; the image export matches the reviewed browser/PDF composition.
- All four export commands completed. Both PPTX packages contain ten slides. Editable PPTX contains native text runs on every slide (4–16 runs per slide) plus rasterized graphics. Image PPTX stores each slide as an image background, with no editable text.
- npm audit reported zero known vulnerabilities after pinned overrides for DOMPurify/image-size and updating sharp to 0.35.6.

## Limits and deviations

- PowerPoint/LibreOffice is unavailable, so editable PPTX was inspected structurally, not rendered in an Office engine. Font substitution and text reflow in PowerPoint remain unverified. Mermaid, logos, and equations are pictures; named fonts are not embedded.
- Automatic bounds checks do not prove the absence of semantic overlap or adequate diagram label sizes. Manual review remains mandatory. Architecture labels are smaller than body prose; review them at classroom projection distance.
- The reusable semantic layouts share base geometry. The introductory demo does not contain fabricated experimental plots; dedicated paper-contribution/plot compositions must be visually checked when real scientific content is authored.
- Bibliography preparation writes one generated theme module. Preview/export one day at a time; course exports are sequential. Reference slide entry selection is explicit in Markdown while all reference metadata comes from BibTeX.
- The theme reproduces the template's typography, colors, English logo, and restrained spacing; it is a web adaptation, not a pixel-identical reproduction of every original PowerPoint master.
- Authored figures and theme assets are tracked normally; generated screenshots and exports are ignored by directory.
