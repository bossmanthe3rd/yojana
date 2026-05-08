"""Extractor — turn raw scraped pages into structured scheme records.

Runs an LLM extraction pass over the raw HTML and emits records that
conform to the `schemes` table schema in db/schema.sql.
"""

from typing import Any


async def extract(raw_html: str, source_url: str) -> dict:
    """Extract a structured scheme record from raw scraped content."""
    pass
