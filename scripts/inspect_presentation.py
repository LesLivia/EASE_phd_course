#!/usr/bin/env python3
"""Inspect slide count, masters, layouts, placeholders, and text in a PPTX."""

from __future__ import annotations

import argparse
from pathlib import Path

from pptx import Presentation


def inspect(path: Path) -> None:
    prs = Presentation(str(path))
    print(f"file: {path}")
    print(f"size: {prs.slide_width} x {prs.slide_height} EMU")
    print(f"slides: {len(prs.slides)}")
    print(f"masters: {len(prs.slide_masters)}")
    print(f"layouts: {len(prs.slide_layouts)}")
    print("layout names: " + ", ".join(layout.name for layout in prs.slide_layouts))
    fonts = set()
    sizes = set()
    for slide in prs.slides:
        for shape in slide.shapes:
            if not shape.has_text_frame:
                continue
            for paragraph in shape.text_frame.paragraphs:
                for run in paragraph.runs:
                    if run.font.name:
                        fonts.add(run.font.name)
                    if run.font.size:
                        sizes.add(str(run.font.size.pt))
    if fonts:
        print("explicit fonts: " + ", ".join(sorted(fonts)))
    if sizes:
        print("explicit font sizes (pt): " + ", ".join(sorted(sizes, key=float)))
    for index, slide in enumerate(prs.slides, start=1):
        print(f"slide {index}: layout={slide.slide_layout.name!r}, shapes={len(slide.shapes)}")
        for shape in slide.shapes:
            if shape.has_text_frame and shape.text.strip():
                kind = shape.placeholder_format.type if shape.is_placeholder else "text-box"
                print(f"  {kind}: {shape.text!r}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("presentation", type=Path)
    inspect(parser.parse_args().presentation)


if __name__ == "__main__":
    main()
