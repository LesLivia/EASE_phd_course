#!/usr/bin/env python3
"""Generate editable, title-slide-only decks from the DEIB template."""

from __future__ import annotations

import argparse
from pathlib import Path
from typing import Iterable

from pptx import Presentation
from pptx.enum.shapes import PP_PLACEHOLDER


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_TEMPLATE = ROOT / "slides" / "template_deib.pptx"
DAY_TITLES = {
    1: "Introduction and Requirements Engineering",
    2: "Software Architectures for AI-enabled Systems",
    3: "Testing",
    4: "Formal Verification",
    5: "MLOps and DevOps",
}


def remove_slides_after_first(prs: Presentation) -> None:
    """Keep the template's first slide and remove all example slides."""
    slide_ids = list(prs.slides._sldIdLst)
    for slide_id in slide_ids[1:]:
        relationship_id = slide_id.rId
        prs.part.drop_rel(relationship_id)
        prs.slides._sldIdLst.remove(slide_id)


def replace_text(shape, text: str) -> None:
    if not shape.has_text_frame:
        return
    shape.text_frame.clear()
    shape.text_frame.paragraphs[0].text = text


def set_title_slide_text(prs: Presentation, title: str, subtitle: str, date_author: str) -> None:
    """Fill the existing title-slide placeholders without changing layout or styling."""
    slide = prs.slides[0]
    title_shape = subtitle_shape = date_shape = None
    text_shapes = [shape for shape in slide.shapes if shape.has_text_frame]

    for shape in text_shapes:
        if not shape.is_placeholder:
            continue
        placeholder_type = shape.placeholder_format.type
        if placeholder_type == PP_PLACEHOLDER.TITLE:
            title_shape = shape
        elif placeholder_type == PP_PLACEHOLDER.SUBTITLE:
            subtitle_shape = shape

    # The DEIB title slide contains a date/author text box rather than a
    # standard placeholder; identify it by its existing text and preserve its
    # position, typography, and paragraph formatting.
    for shape in text_shapes:
        if "|" in shape.text or shape.text.strip().startswith("02."):
            date_shape = shape
            break

    if title_shape is None:
        raise ValueError("The template's first slide has no title placeholder")
    replace_text(title_shape, title)
    if subtitle_shape is not None:
        replace_text(subtitle_shape, subtitle)
    if date_shape is not None:
        replace_text(date_shape, date_author)


def generate(template: Path, output: Path, title: str, subtitle: str, date_author: str) -> None:
    if template.resolve() == output.resolve():
        raise ValueError("Refusing to overwrite the original template")
    prs = Presentation(str(template))
    remove_slides_after_first(prs)
    set_title_slide_text(prs, title, subtitle, date_author)
    output.parent.mkdir(parents=True, exist_ok=True)
    prs.save(str(output))


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--template", type=Path, default=DEFAULT_TEMPLATE)
    parser.add_argument("--output", type=Path, help="Output path for a single presentation")
    parser.add_argument("--day", type=int, choices=range(1, 6), help="Generate one course day")
    parser.add_argument("--title", help="Title for a single generated presentation")
    parser.add_argument("--subtitle", default="EASE — Engineering AI-enabled Software Systems")
    parser.add_argument("--date-author", default="EASE PhD course | Politecnico di Milano")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    if args.output and not args.title:
        raise SystemExit("--title is required when using --output")
    if args.day and args.output:
        raise SystemExit("Use either --day or --output, not both")

    if args.day:
        title = f"Day {args.day} — {DAY_TITLES[args.day]}"
        generate(args.template, ROOT / "slides" / f"day_{args.day}" / "lecture.pptx", title, args.subtitle, args.date_author)
        return

    if args.output:
        generate(args.template, args.output, args.title, args.subtitle, args.date_author)
        return

    for day, topic in DAY_TITLES.items():
        generate(
            args.template,
            ROOT / "slides" / f"day_{day}" / "lecture.pptx",
            f"Day {day} — {topic}",
            args.subtitle,
            args.date_author,
        )


if __name__ == "__main__":
    main()
