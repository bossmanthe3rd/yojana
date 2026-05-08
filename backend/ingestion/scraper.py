"""Scraper — pull raw scheme pages from official portals.

Uses Playwright to handle JS-heavy government sites (myScheme, NSP, etc.)
and dumps the raw HTML/PDF into raw_pages/ for downstream extraction.
"""

from typing import Any


async def scrape(source_url: str) -> str:
    """Fetch a single scheme page and return raw HTML/text."""
    pass


async def scrape_index(index_url: str) -> list[str]:
    """Fetch a listing/index page and return discovered scheme URLs."""
    pass
