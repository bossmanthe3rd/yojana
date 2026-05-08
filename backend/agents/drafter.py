"""Drafter agent — generates ready-to-submit application drafts."""

from typing import Any


async def draft_applications(matches: list, user_profile: dict) -> list:
    """Generate complete application content for each matched scheme.

    Runs concurrently across all matches (one LLM call per match, fanned out
    via asyncio.gather) so the user sees all drafts in roughly the time of
    the slowest single draft.

    Args:
        matches: The output of `matchmaker.match_schemes`.
        user_profile: The intake form payload.

    Returns:
        A list parallel to `matches`, where each entry contains the
        rendered application body, suggested attachments, and a generated
        PDF URL once the PDF stage has run.
    """
    pass
