"""Community signals — write anonymised match outcomes for the heatmap."""

from typing import Any


async def write_signal(user_profile: dict, matched_scheme_ids: list, gap_types: list) -> None:
    """Insert one anonymised record into the community_signals table.

    Captures only demographic buckets (beneficiary_type, state, age_group,
    income_bracket, etc.) plus which scheme IDs matched and which gap types
    were observed — never PII like email or GSTIN.
    """
    pass
