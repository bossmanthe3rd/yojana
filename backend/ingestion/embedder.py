"""Embedder — produce 768-dim vectors for each scheme record.

The dimensionality must match `schemes.embedding vector(768)` in schema.sql.
"""

from typing import Any


async def embed(text: str) -> list[float]:
    """Return a 768-dim embedding for the given text."""
    pass


async def embed_scheme(scheme: dict) -> list[float]:
    """Build the canonical embedding text for a scheme and embed it."""
    pass
