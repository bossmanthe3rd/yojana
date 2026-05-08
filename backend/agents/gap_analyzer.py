"""Gap analyzer agent — turns near-misses into actionable next steps."""

from typing import Any


async def analyze_gaps(near_misses: list, user_profile: dict) -> dict:
    """Identify blocking conditions in near-miss schemes and explain how to fix them.

    For each scheme that the matchmaker flagged as a near-miss (e.g. user is
    one document, one age year, or one income tier away from eligibility),
    the analyzer classifies the blocker as `hard` (legally impossible) or
    `soft` (fixable), and returns concrete fix steps plus a time-to-eligible
    estimate when applicable.

    Args:
        near_misses: Schemes the matchmaker marked as close-but-not-quite.
        user_profile: The intake form payload.

    Returns:
        A dict keyed by scheme_id, where each value contains
        `blocking_condition`, `gap_type`, `fix_required`, `time_to_eligible`,
        `alternative_scheme_id`, and `recommended_action`.
    """
    pass
