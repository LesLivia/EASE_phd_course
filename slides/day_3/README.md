# Day 3 — Testing

## Presentation status

`slides.md` contains the opening section on V&V and testing foundations: five section dividers, forty-three content slides, and two generated bibliography slides. Suggested teaching time is approximately 55–65 minutes for the opening and 45–55 minutes for each deep dive, including discussion. The remainder of the five-hour day is not yet developed. Preview with `npm run dev -- slides/day_3/slides.md`. The PDF export also refreshes the Git-visible [day-3-slides.pdf](day-3-slides.pdf) snapshot.

The section distinguishes verification from validation, introduces testing vocabulary, then condenses the oracle problem, test-set representativeness, and testing at multiple system levels into three challenges. Its pedestrian-detection system and fault chain are illustrative; they do not represent a reported experiment or deployment. The final slide is a roadmap, not an assertion that the later techniques are mutually exclusive.

Validation: all 50 slides were rendered at 1600 × 900, inspected in a contact sheet, and checked with no detected browser errors or overflow. All thirteen cited keys resolve against `references.bib`. The 50-page PDF was rendered and visually inspected separately; standalone HTML was opened offline. As in the current Day 1 workflow, PowerPoint exports are not maintained.

Figure preference: use high-resolution sources and remove surrounding black frames without removing structural lines in a figure. Avoid standalone slogans or explanatory disclaimers in the slide body; cite the source of the content.

The neural-network example uses a synthetic pedestrian image and its actual resized, normalized RGB input values. It presents a test procedure without reporting a model prediction. The classifier is a whole-image classifier, not an object detector.

## Sources and access

The open full texts of Avizienis et al. (2004), Barr et al. (2015), Sculley et al. (2015), and Zhang et al. (2022) were inspected through the web research tool, together with the NASA systems engineering handbook. The handbook is guidance, not a scientific paper. DOI and open-text links appear in `references.bib`. Slidev syntax was checked against its official documentation.

The user supplied local copies of the cited papers and handbook. Figures are cropped from Barr et al. (2015), Fig. 1, and Avizienis et al. (2004), Fig. 11, and attributed on the corresponding slides. Full papers remain outside the repository. The cropped figures are included as teaching assets; their source publications may impose reuse conditions.

## Metamorphic testing

The section covers the oracle problem, the source/follow-up workflow, a relation and pseudocode, three examples with the same test-element layout, and GeMTest. The DeepTest example reproduces Figure 1 from the user-supplied local paper at high rendering resolution; the original embedded images limit detail. The sorting and pedestrian examples are pedagogical; no classifier was executed. The GeMTest code follows the repository README and has not been run or pinned locally.

Segura et al. (2016) and Tian et al. (2018) were inspected in full-text sources, and the GeMTest repository documentation was inspected. The GeMTest research paper PDF could not be opened during this pass; the section cites the accessible framework documentation instead and does not attribute research results to that paper. The 1998 Chen et al. technical report was accessible but its extracted text was corrupted, so it is not cited.

## Search-based testing and red teaming

The search-based section uses the full texts of McMinn (2011) and Ben Abdessalem et al. (2016), both supplied locally, together with the official pymoo getting-started documentation. The red-teaming section uses the supplied full texts of Feffer et al. (2024) and Debenedetti et al. (2024), plus AgentDojo documentation. Source crops use McMinn Figure 3, Ben Abdessalem Figure 1 and AgentDojo Figure 1. Copyright and source reuse conditions may apply to those figures.

The parking, pedestrian-confidence and agent scenarios are pedagogical designs rather than reported experimental results. The three agent-workflow illustrations are generated teaching graphics; the pedestrian and ADAS slides reuse their existing image and cited paper figure. The ADAS case describes the paper’s PeVi setting. Neither pymoo nor AgentDojo was installed or run for this presentation. Their documentation may reference external resources and hosted models; an offline tutorial needs pinned dependencies, appropriate local model access and separate validation. The five-hour day has no separate afternoon practical session.
