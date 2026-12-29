# Day 3 — Testing

## Presentation status

`slides.md` contains the opening section on V&V and testing foundations: two section dividers, thirteen content slides, and a generated bibliography. Suggested teaching time is approximately 55–65 minutes including discussion. The remainder of the five-hour day is not yet developed. Preview with `npm run dev -- slides/day_3/slides.md`. The PDF export also refreshes the Git-visible [day-3-slides.pdf](day-3-slides.pdf) snapshot.

The section distinguishes verification from validation, introduces testing vocabulary, then condenses the oracle problem, test-set representativeness, and testing at multiple system levels into three challenges. Its pedestrian-detection system and fault chain are illustrative; they do not represent a reported experiment or deployment. The final slide is a roadmap, not an assertion that the later techniques are mutually exclusive.

Validation: all 16 slides were rendered at 1600 × 900, inspected in a contact sheet, and checked with no detected browser errors or overflow. All five cited keys resolve against `references.bib`. The 16-page PDF was rendered and visually inspected separately; standalone HTML was opened offline. As in the current Day 1 workflow, PowerPoint exports are not maintained.

Figure preference: use high-resolution sources and remove surrounding black frames without removing structural lines in a figure. Avoid standalone slogans or explanatory disclaimers in the slide body; cite the source of the content.

The neural-network example uses a synthetic pedestrian image and its actual resized, normalized RGB input values. It presents a test procedure without reporting a model prediction. The classifier is a whole-image classifier, not an object detector.

## Sources and access

The open full texts of Avizienis et al. (2004), Barr et al. (2015), Sculley et al. (2015), and Zhang et al. (2022) were inspected through the web research tool, together with the NASA systems engineering handbook. The handbook is guidance, not a scientific paper. DOI and open-text links appear in `references.bib`. Slidev syntax was checked against its official documentation.

The user supplied local copies of the cited papers and handbook. Figures are cropped from Barr et al. (2015), Fig. 1, and Avizienis et al. (2004), Fig. 11, and attributed on the corresponding slides. Full papers remain outside the repository. The cropped figures are included as teaching assets; their source publications may impose reuse conditions.

## Remaining Day 3 material

Metamorphic testing, search-based testing, and red teaming/agentic-system testing remain to be specified and sourced. The five-hour day has no separate afternoon practical session.
