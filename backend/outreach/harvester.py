"""Harvester — discover potential beneficiaries from public registries.

Pulls public records (e.g. GST listings, Udyam registrations) that look
like a fit for a given scheme and queues outreach via the notifier. Every
contact attempt is logged to outreach_sent so we never message the same
identifier twice.
"""

from typing import Any


async def harvest(beneficiary_type: str, state: str) -> list[dict]:
    """Return a list of candidate identifiers (with metadata) for outreach."""
    pass


async def queue_outreach(candidates: list[dict], schemes: list[dict]) -> int:
    """Push a batch of harvested candidates into the outreach pipeline."""
    pass
