"""Loader — upsert extracted + embedded scheme records into Supabase."""

from typing import Any


async def load_schemes(records: list[dict]) -> int:
    """Upsert a batch of scheme records. Returns the number of rows written."""
    pass


async def load_from_seed_json(path: str = "ingestion/schemes.json") -> int:
    """Load the bundled seed file (schemes.json) into the schemes table."""
    pass
