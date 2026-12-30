# Day 4 — Formal Verification

## Presentation status

`slides.md` contains the opening section: a section divider, eight content slides, and a generated bibliography. Suggested teaching time is approximately 39 minutes, including discussion. It connects Day 3's testing techniques to a model-based verification question and introduces neural network verification, probabilistic system verification, and runtime enforcement as the roadmap. The later sections remain to be developed.

Preview with `npm run dev -- slides/day_4/slides.md`. The whole-image pedestrian classifier is illustrative: no model prediction or verification result is reported. The set of inputs and property require independent justification; model-level guarantees do not automatically establish system safety. AgentSpec is introduced as runtime enforcement, distinct from a proof over all executions.

Slide preference: cite the papers supporting slide content. Do not add standalone slogans, vague quotations, or “illustrative example only” disclaimers to slide bodies; put relevant context in speaker notes.

## Sources and access

`references.bib` is authoritative for the cited opening slides. The full texts of Barr et al. (2015), Segura et al. (2016), and Liu et al. (2021) were previously inspected in open versions. The user-supplied full text of Seshia et al. (2022), DOI 10.1145/3503914, was inspected for the opening; the verification panel of its Figure 1 is reproduced as a cropped teaching asset. Publication reuse conditions may apply. The initial bibliography covers the opening only; future sections require their own selected and inspected sources. Slidev syntax was checked against its official documentation. The Day 3 draft provides the examples and teaching sequence.

## Remaining lecture

Neural network verification and Marabou, probabilistic system verification with PRISM, agent runtime enforcement with AgentSpec, and the final synthesis remain to be developed. The session is morning only; there is no separate afternoon practical.

## Validation and exports

The ten slides were rendered at 1600 × 900 and inspected in a contact sheet; the browser check reported no resource errors or detected overflow. The four bibliography keys resolve. The revised ten-page PDF was rendered and inspected in a contact sheet. HTML, image-based PowerPoint, and editable PowerPoint were regenerated but their updated appearances have not been independently visually inspected. The domain SVG and paper figure are images in the editable export, and fonts are named rather than embedded; font substitution and layout differences remain possible. Generated outputs are in `export/` and are ignored by Git.
