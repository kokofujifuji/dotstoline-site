#!/usr/bin/env python3
"""Screenshot each .slide in an Instagram carousel HTML file to 1080x1350 PNG."""

import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

BROWSERS = Path.home() / "Library" / "Caches" / "ms-playwright"


def render(html_path: Path, out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    os.environ["PLAYWRIGHT_BROWSERS_PATH"] = str(BROWSERS)

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(
            viewport={"width": 1080, "height": 1600},
            device_scale_factor=1,
        )
        page.goto(html_path.resolve().as_uri(), wait_until="networkidle")
        page.evaluate("() => document.fonts.ready")
        families = page.evaluate(
            """() => [...document.fonts]
                .filter((font) => font.status === 'loaded')
                .map((font) => font.family)"""
        )
        print("fonts:", ", ".join(sorted(set(families))))

        slides = page.locator(".slide")
        count = slides.count()
        if count == 0:
            raise SystemExit(f"No .slide elements in {html_path}")

        for index in range(count):
            dest = out_dir / f"{index + 1:02d}.png"
            slides.nth(index).screenshot(path=str(dest))
            print(dest)

        browser.close()


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit("usage: python3 instagram/render.py <carousel.html> [out-dir]")

    html = Path(sys.argv[1])
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else html.parent
    render(html, out)
