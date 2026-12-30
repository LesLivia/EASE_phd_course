# Day 4 — Formal Verification

## Presentation status

`slides.md` contains the opening, neural-network verification, Marabou, and probabilistic system verification: three section dividers, thirty-seven content slides, and two generated bibliography slides. Suggested teaching time is approximately 39 minutes for the opening and 46–50 minutes for the foundations, 45–50 minutes for Marabou, and approximately 53–55 minutes for probabilistic verification, including discussion. It connects Day 3's testing techniques to a model-based verification question and introduces neural network verification, probabilistic system verification, and runtime enforcement as the roadmap. AgentSpec and the final synthesis remain to be developed.

Preview with `npm run dev -- slides/day_4/slides.md`. The whole-image pedestrian classifier is illustrative: no model prediction or verification result is reported. The set of inputs and property require independent justification; model-level guarantees do not automatically establish system safety. AgentSpec is introduced as runtime enforcement, distinct from a proof over all executions.

Slide preference: fill each reference slide before adding another, while preserving readability. Cite the papers supporting slide content. Do not add standalone slogans, vague quotations, or “illustrative example only” disclaimers to slide bodies; put relevant context in speaker notes.

## Sources and access

`references.bib` is authoritative for the cited opening slides. The full texts of Barr et al. (2015), Segura et al. (2016), and Liu et al. (2021) were previously inspected in open versions. The user-supplied full text of Seshia et al. (2022), DOI 10.1145/3503914, was inspected for the opening; the verification panel of its Figure 1 is reproduced as a cropped teaching asset. Publication reuse conditions may apply. The supplied full texts of Leofante et al. (2018) and Bunel et al. (2018) were inspected for the foundations; the network and ReLU figures are cropped from Leofante et al., Figures 1 and 2. Figure reuse conditions may apply. The open full text of the VNN-COMP 2023 report by Brix et al. was inspected; its reported counts refer to that edition. The ACAS-inspired advisory property is a teaching example, not a quoted benchmark property. No solver run or result is claimed. The supplied full text of Wu et al. (2024), Marabou 2.0, was inspected; Figure 1 is reproduced as a cropped teaching asset. Its published version is licensed CC BY 4.0. The official Marabou API documentation was checked for the query interface. The supplied full texts of Kwiatkowska et al. (2001) and Calinescu et al. (2026) were inspected for probabilistic verification. Figures 2 and 3 of Calinescu et al. are cropped teaching assets from the CC BY 4.0 paper. The official PRISM manual was checked for model and property syntax. Future sections require their own selected and inspected sources. Slidev syntax was checked against its official documentation. The Day 3 draft provides the examples and teaching sequence.

## Marabou worked example

The one-neuron network and both input intervals are teaching choices. The first query is analytically unsatisfiable and the second has the stated hand-constructed witness; neither result is a reported solver run. The generator `examples/make_one_relu.py` creates the ONNX file under `export/`; ONNX 1.19.0 checked its structure and its reference evaluator produced the expected outputs at 0, 0.5, 1, 1.125 and 1.5. `examples/query_one_relu.py` formulates both queries using the documented API. Marabou is not installed here, so its parser, API compatibility, and solver outcomes remain unverified; the example is not a pinned, reproducible tool environment.

## Probabilistic verification example

The task DTMC and transition probabilities come from Calinescu et al. Figure 2. The eventual-success probability 16/19 and the three-step probability 0.84 are independently derived teaching calculations, checked with exact rational arithmetic; they are not reported PRISM outputs or measurements. The companion `examples/task-retry.pm` and `examples/task-retry.props` encode the model and queries using syntax checked against the PRISM manual. PRISM is not installed here, so the model and properties have not been parsed or executed by PRISM. ULTIMATE is a separate framework that can call PRISM and other engines; it has not been run here.

## Remaining lecture

Agent runtime enforcement with AgentSpec, and the final synthesis remain to be developed. The session is morning only; there is no separate afternoon practical.

## Validation and exports

All 42 slides were rendered at 1600 × 900 and inspected in a contact sheet; the browser check reported no resource errors or detected overflow. The eleven bibliography keys resolve. The probabilistic section and references were inspected in separate PDF and image-based PowerPoint contact sheets; the corrected undated manual reference was checked in both final exports. The standalone HTML and editable PowerPoint were generated, but their current appearances have not been independently visually inspected. The editable PowerPoint retains the cropped figures and institutional graphics as images; fonts including Manrope, Menlo and Roboto are named rather than embedded, so font substitution and layout differences remain possible. Generated outputs are in `export/` and are ignored by Git.
