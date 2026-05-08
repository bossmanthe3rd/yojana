"""Supabase client singleton + Realtime broadcast helper."""

import os
from typing import Any

from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

SUPABASE_URL: str = os.getenv("SUPABASE_URL", "")
SUPABASE_KEY: str = os.getenv("SUPABASE_KEY", "")

# Singleton Supabase client. Imported as `from db.client import supabase`.
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY) if SUPABASE_URL and SUPABASE_KEY else None  # type: ignore[assignment]


async def broadcast_agent_status(event: str, data: dict) -> None:
    """Broadcast an event to the Supabase Realtime channel "agent-status".

    The frontend dashboard subscribes to this channel and renders the
    incoming events as a live activity feed (matchmaker.start, drafter.done,
    gap_analyzer.error, etc.).

    Args:
        event: Short event name, e.g. "matchmaker.start".
        data: Arbitrary JSON-serialisable payload describing the event.
    """
    pass
