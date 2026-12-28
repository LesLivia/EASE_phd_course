# EASE — Engineering AI-enabled Software Systems

EASE is a PhD course on the methods, principles, and practices of engineering AI-enabled software systems, covering both conventional machine learning and agentic AI.

The course is organized into five days, combining research-driven lectures in the morning with practical sessions based on provided use cases in the afternoon.

| Day | Topic | Morning — Lecture | Afternoon — Practical session |
| --- | --- | --- | --- |
| 1 | Introduction and Requirements Engineering | Foundations of AI-enabled systems; behavioral, uncertainty-aware, and safety requirements. | Elicit, refine, and specify requirements for the use cases. |
| 2 | Architecture and Design | Architectural patterns for ML-enabled and agentic systems; design trade-offs and dependability mechanisms. | Design and compare alternative system architectures. |
| 3 | Testing | Test oracles, test generation, metamorphic testing, robustness, and adversarial testing. | Design and execute tests on the provided implementations and analyze failures. |
| 4 | Verification | Neural network verification, system-level formal verification, and runtime verification. | Formalize properties, apply verification techniques, and assess the resulting guarantees. |
| 5 | DevOps and MLOps | Deployment, monitoring, drift detection, versioning, and continuous assurance. | Analyze the impact of system evolution and devise monitoring and regression testing strategies. |

## Repository organization

- `slides/template_deib.pptx` is the unmodified institutional DEIB PowerPoint template.
- `slides/day_1/` through `slides/day_5/` contain each day's lecture scaffold, bibliography, and editable presentation.
- `scripts/` contains template inspection, presentation generation, and rendering helpers.
- `AGENTS.md` records the conventions for preparing the scientific content later.

## Slide generation workflow

Create or update the environment, then generate the five title-slide-only decks:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python scripts/generate_presentations.py
```

Inspect the template or a generated deck with:

```bash
.venv/bin/python scripts/inspect_presentation.py slides/template_deib.pptx
```

If LibreOffice is installed, render a deck to temporary PNG files for visual inspection:

```bash
.venv/bin/python scripts/render_presentation.py slides/day_1/lecture.pptx --output-dir .render/day_1
```

The generation script accepts `--title`, `--subtitle`, and `--date-author` for one-off presentations; lecture-specific content should remain in the corresponding day's `README.md` and should not be hardcoded into the reusable scripts.
