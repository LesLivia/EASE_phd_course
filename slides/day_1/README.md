# Day 1 — Introduction and Requirements Engineering

## Presentation status

`slides.md` contains three course-opening slides, eight foundations slides, and one generated bibliography slide. The foundations are designed for approximately 35–40 minutes including discussion. The requirements engineering lecture and practical session remain undeveloped.

Preview with `npm run dev -- slides/day_1/slides.md`. HTML and PDF exports in `export/` are generated and ignored by Git. PowerPoint exports are no longer maintained. The template is never edited in place.

Validation: all 12 browser slides were rendered at 1600 × 900 and inspected, with no detected resource errors or overflow. The previous PDF was visually inspected; the updated PDF contains 12 slides. All seven cited keys resolve against the bibliography. The standalone HTML was regenerated.

Lecturer profiles and portrait sources, checked 28 December 2026: [Livia Lestingi](https://leslivia.github.io/) and [Luciano Baresi](https://baresi.faculty.polimi.it/). The portraits are reused from their personal academic websites for identification in this course; no open licence or broader redistribution permission is asserted.

## Section 1 — Foundations of AI-enabled and Agentic Software Systems

### Objectives

- Distinguish programmed and learned behavior, and a model from its containing component and system.
- Identify how learned behavior qualifies assumptions in requirements, design, implementation, verification and operation.
- Explain why model evidence depends on conditions and does not alone establish system correctness.
- Describe an embodied agent's feedback loop and how physical interaction adds timing, sensing and safety constraints.

### Narrative and timing

1. Programmed and learned behavior (4 min); the lifecycle as an organizing lens (3 min).
2. Requirements (5 min), design (5 min), implementation (4 min), verification (5 min), and operation (4 min).
3. Embodied agents in a home (5 min); transition to the requirements question.

The waterfall is an analytical device, not a prescribed process. Established techniques remain applicable, and incomplete specifications, uncertainty, and environmental change also occur in conventional systems. The examples describe an illustrative pedestrian-detection pipeline and an illustrative home assistant robot, not deployed systems or measured results.

### Scientific basis and source access

The slide references are generated from `references.bib`. The cited survey by Martínez-Fernández et al., ReAct, Li's agent survey, and Sculley et al. were inspected in accessible full-text versions. Kästner's book is an open, evolving teaching resource. Habiba et al. (2024) was inspected in its open arXiv full text; the publisher page and TUM PDF could not be opened directly during this pass. Kästner and Kang's teaching paper was inspected in its open full text and informed the overall systems perspective, although it is not directly cited on a slide.

The requested Habiba and Wagner retrospective (DOI `10.1007/s00766-026-00483-8`) could not be opened directly during this pass. Indexed excerpts were discoverable, but the article is not used as evidence for a slide claim. The annotated bibliography is a discovery index, not primary evidence. No inaccessible source was reconstructed or included as an asserted finding.

Slidev syntax and export behavior were checked against the [official documentation](https://sli.dev/guide/syntax). The driving and home-robot scenarios are pedagogical illustrations, not empirical results from the cited papers.

## Remaining Day 1 material

The later requirements engineering lecture and practical session remain to be specified.

## Practical session

_Not developed in this section._
