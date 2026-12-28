# DEIB Slidev theme

The reusable `cover` layout uses the original Cover A graphics as a local background with editable text. Set `subtitle`, `lecturers`, and `affiliation` in slide frontmatter and supply the title as Markdown. Its 16:9 composition preserves the original two circles, guide lines, and institutional marks. The reusable `section` layout restores the original template’s blue section-divider graphics, with editable title and optional `number` frontmatter. Use it at the start of each new lecture section. Content layouts retain their white-canvas styling. See `assets/README.md` for source provenance.

Derived from the supplied template: 16:9 canvas; Manrope headings and body; navy `#102C53`, blue `#5094B2`, pale blues `#BAD5E1` and `#E8F1F4`; white background. `assets/image3.png` is the template's English institutional logo. The local font comes from the OFL-licensed `@fontsource/manrope` package. Institutional assets retain their original ownership.

Layouts: `default`, `cover`, `section`, and `comparison` (slots `header`, default, `right`). Use the default layout with semantic headings and a Mermaid/SVG diagram for architecture and pipelines, tables or local scientific plots for results, math and fenced code for worked examples, and concise contribution/assumption/limitation blocks for paper discussions. Grid `.cols` supports paired evidence and limitations. The demo exercises definitions, comparison, architecture, feedback loops, tables, code, math, and open problems; dedicated scientific plot and paper-contribution samples remain outside this introductory demo.

Semantic layout aliases: `concept`, `architecture`, `method`, `paper`, `results`, `example`, and `limitations`. Architecture/results accept an `interpretation` slot; method/paper/example use the comparison slots. These reuse the validated base geometry. For papers put the contribution in the default slot and assumptions/limitations in `right`; for results put the plot/table in default and interpretation below. Dedicated scientific plot and paper-content examples still require validation when authored.

Use `<Cite keys="bibkey,otherkey" />` and `<References keys="bibkey,otherkey" />`. Both resolve metadata from the day's BibTeX file. Run preparation before preview/export; generated `bibliography.json` must not be edited or committed. Bibliography keys are explicit selections, not duplicated metadata. Split long reference lists across slides.

Example section divider:

```md
---
layout: section
number: "01"
---

# Section title
```
