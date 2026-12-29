# Day 1 — Introduction and Requirements Engineering

## Presentation status

`slides.md` contains three course-opening slides, six section dividers, eight foundations slides, three RE landscape slides, seven goal-oriented RE and i* slides, eighteen Scenic, FRET and SLEEC slides, and two generated bibliography slides. The foundations are designed for approximately 38–43 minutes including discussion. The remaining requirements techniques and practical session remain undeveloped.

Preview with `npm run dev -- slides/day_1/slides.md`. Generated exports in `export/` are ignored by Git. The PDF export also refreshes the Git-visible [day-1-slides.pdf](day-1-slides.pdf) snapshot. PowerPoint exports are no longer maintained. The template is never edited in place.

Validation: all 47 slides were rendered at 1600 × 900, inspected individually or in a contact sheet, and checked with no detected resource errors or overflow. All sixteen cited keys resolve against `references.bib`. The 47-page PDF was rendered and visually inspected separately; standalone HTML was generated locally. PowerPoint exports are no longer maintained.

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

## Section 2 — Requirements engineering landscape and i*

The landscape uses three slides (approximately 15–20 min). It introduces stakeholder intent, context, evidence, and the 2024 mapping study. The seven i* slides (approximately 35–40 min) cover goal analysis, the history and core notation of i*, links, a worked goal model, the ML extension and a worked ML example. Driving examples are illustrative, not the paper's empirical cases.

The iStar 2.0 guide is a community language guide rather than a peer-reviewed research paper. The Barrera et al. paper presents an Ecore metamodel and two application case studies; it does not establish safety or generalize its evaluation to driving. The worked i* example uses selected iStar 2.0 notation. The ML example is an explanatory instantiation of selected metamodel concepts and does not claim to reproduce the full graphical syntax. The iStar 2.0 element shapes and alternative refinements follow the language guide. The base piStar editor is available from [its source repository](https://github.com/jhcp/piStar); direct support for the paper's ML extension was not established. No remote tool is needed to present the slides.

## Sections 4–6 — Scenic, FRET and SLEEC

Each section has six content slides following the same progression: purpose, research history, core language constructs, worked examples and scope or limitations. Suggested teaching time is approximately 30–35 minutes per section, including discussion. Scenic and FRET use the running autonomous-driving context; SLEEC uses the illustrative home assistant robot. Numeric time and probability bounds are teaching choices, not reported measurements, legal requirements or safety thresholds.

The Scenic fragment follows published Scenic 3 syntax and official documentation but has not been executed in Scenic during preparation. The FRETish examples follow published grammar but have not been parsed in FRET. The SLEEC examples follow the paper's rule structure, but require event/measure declarations for a complete specification and were not parsed in LEGOS-SLEEC. No claim of tool-validated syntax or execution results is made. External links point to source repositories; the presentation itself uses local assets.

### Scientific basis and source access

The slide references are generated from `references.bib`. The cited survey by Martínez-Fernández et al., ReAct, Li's agent survey, and Sculley et al. were inspected in accessible full-text versions. Kästner's book is an open, evolving teaching resource. Habiba et al. (2024) was inspected in its open arXiv full text; the publisher page and TUM PDF could not be opened directly during this pass. Kästner and Kang's teaching paper was inspected in its open full text and informed the overall systems perspective, although it is not directly cited on a slide.

The requested Habiba and Wagner retrospective (DOI `10.1007/s00766-026-00483-8`) could not be opened directly during this pass. Indexed excerpts were discoverable, but the article is not used as evidence for a slide claim. The annotated bibliography is a discovery index, not primary evidence. No inaccessible source was reconstructed or included as an asserted finding.

Slidev syntax and export behavior were checked against the [official documentation](https://sli.dev/guide/syntax). Yu (1995), the iStar 2.0 guide, Barrera et al. (2024), Fremont et al. (2019), Giannakopoulou et al. (2020), Kolyakov et al. (2025), Fremont et al. (2023), Mavridou et al. (2027), and Getir Yaman et al. (2025) were inspected in full-text sources. The driving and home-robot scenarios are pedagogical illustrations, not empirical results from the cited papers.

## Remaining Day 1 material

The later requirements engineering lecture and practical session remain to be specified.

## Practical session

_Not developed in this section._
