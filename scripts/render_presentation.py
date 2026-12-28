#!/usr/bin/env python3
"""Render a PPTX to PDF/PNG using a locally installed LibreOffice."""

from __future__ import annotations

import argparse
import shutil
import subprocess
import tempfile
from pathlib import Path


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("presentation", type=Path)
    parser.add_argument("--output-dir", type=Path, default=Path(".render"))
    args = parser.parse_args()

    office = shutil.which("libreoffice") or shutil.which("soffice")
    if office is None:
        raise SystemExit("LibreOffice/soffice is not installed; rendering was not performed.")

    args.output_dir.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="ease-render-") as profile_dir:
        subprocess.run(
            [office, f"-env:UserInstallation=file://{profile_dir}", "--headless", "--convert-to", "pdf", "--outdir", str(args.output_dir), str(args.presentation)],
            check=True,
        )
    pdf = args.output_dir / f"{args.presentation.stem}.pdf"
    print(f"rendered PDF: {pdf}")
    if shutil.which("pdftoppm"):
        prefix = args.output_dir / args.presentation.stem
        subprocess.run(["pdftoppm", "-png", str(pdf), str(prefix)], check=True)
        print(f"rendered PNGs: {prefix}-*.png")


if __name__ == "__main__":
    main()
