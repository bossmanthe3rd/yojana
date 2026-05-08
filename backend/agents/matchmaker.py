"""Matchmaker agent — the first stage of the pipeline."""

from typing import Any


async def match_schemes(user_profile: dict) -> list:
    """Find the schemes a user is most likely to qualify for.

    Takes a user profile dict (beneficiary_type, state, age_group,
    income_bracket, help_categories, etc.) and returns a list of the top 4
    matched schemes. Each entry includes the scheme metadata plus a
    short reasoning string explaining *why* this user qualifies.

    Args:
        user_profile: Intake form payload as a dict.

    Returns:
        A list of up to 4 dicts, each shaped like
        {"scheme_id": str, "scheme": dict, "verdict": str,
         "why_you_qualify": str, "one_thing_to_check": str | None}.
    """
    pass
