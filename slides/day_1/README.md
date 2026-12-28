# Day 1 — Introduction and Requirements Engineering

## Opening section

The active presentation, `slides.md`, currently contains only the three course-opening slides: institutional cover, lecturers, and course organization. The technical slide source is preserved in `foundations-draft.md` for subsequent revision and is not included in the opening presentation. No technical content was revised in this task.

Preview: `npm run dev -- slides/day_1/slides.md`. PDF preview: `slides/day_1/export/day-1-opening.pdf` (generated, not tracked).

Validation: all three browser slides and the three exported PDF pages were rendered and visually inspected. The browser check reports zero resource/page errors and zero detected overflow. The original cover was rendered with PowerPoint; its original graphic composition is reused beneath editable Slidev text. The 1920×1080 graphic is rasterized; title, subtitle, lecturer names, and affiliation remain live text. The original template hash was verified unchanged after rendering. Content layouts retain their existing styling.

Lecturer profiles and portrait sources, checked 28 December 2026: [Livia Lestingi](https://leslivia.github.io/) and [Luciano Baresi](https://baresi.faculty.polimi.it/). The portraits are reused from their personal academic websites for identification in this course; no open licence or broader redistribution permission is asserted. Sources and contextual notes are retained in the slide notes.

## Section 1 — Foundations of AI-enabled and Agentic Software Systems (40 minutes)

### Objectives

By the end of this section, students should be able to:

- distinguish a learned model, an AI component, and the software system that embeds it;
- explain how programmed behavior differs from behavior induced by training data, and why training, validation, and operational distributions matter;
- distinguish uncertainty, stochasticity, generalization, and distribution dependence;
- compare conventional ML-enabled systems, LLM-enabled applications, predefined workflows, and agentic systems by where control and decisions reside;
- classify failure mechanisms at model, integration, and environment levels and relate them to established software engineering concerns;
- identify which software engineering assumptions require qualification when behavior is partially learned or delegated.

### Narrative and timing

1. **Behavior is represented differently (7 min):** explicit control logic versus parameters induced by data; model / component / system boundary; training data to learned behavior to behavior in operational context.
2. **What changes when AI is integrated (8 min):** partial specifications, generalization, predictive uncertainty, runtime randomness, distribution shift, and the distinction between model quality and system correctness.
3. **From prediction to delegated action (9 min):** a fixed classifier embedded in a dispatch application compared with an LLM agent that gathers evidence, plans, calls tools, observes results, and revises actions. Contrast scripted workflows with bounded, runtime-selected action sequences.
4. **Failure is a system property (8 min):** component failures; interface and orchestration failures; environment/data feedback; agent planning, tool selection, cascading errors, and constraint violations. Relate these to familiar integration, concurrency, requirements, and operational failures.
5. **What this means for software engineering (8 min):** explicit contracts, repeatability, and compositional reasoning remain useful but do not alone characterize learned behavior or open-ended interaction. Frame the course sequence: requirements, architecture, testing, formal verification, and MLOps/DevOps. End at the requirements problem; no techniques or practical work are included here.

### Examples and diagrams

Use a parcel-dispatch example throughout. A conventional system applies a trained damage classifier and then follows fixed routing logic. An agentic variant receives a goal, searches shipment evidence, calls image and tracking tools, proposes a reroute, checks policy constraints, and observes the outcome. The example is illustrative, not an empirical claim.

The deck diagrams compare (a) source code and learned parameters as different behavior representations, (b) the same model’s training and operational contexts, and (c) fixed control flow with a goal-directed observe–decide–act feedback loop. A failure map separates model, integration/orchestration, and environment causes.

### Scientific basis and source access

The cited claims are grounded in the bibliography below. The openly available Kästner book is a teaching resource, the seaibib repository is a discovery index rather than evidence for a specific scientific claim, and the 2026 retrospective is used only as a pointer to the evolving RE4AI agenda. Its DOI landing page was inaccessible during preparation; no claims from that paper are asserted in these slides. The other referenced articles were inspected through their publisher or open full-text pages. The supplied 2024 RE mapping study and 2020 teaching paper are used for their reported scope and findings; Martínez-Fernández et al. and Yao et al. support the system and agent distinctions.

## Remaining Day 1 material

The later requirements engineering lecture and practical session remain to be specified.

## Practical session

_Not developed in this section._
