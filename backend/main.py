"""Yojana backend — FastAPI app entrypoint.

Wires up the four agents, exposes the public HTTP API, and provides a thin
helper for broadcasting status events over Supabase Realtime so the frontend
agent dashboard can render live progress.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any

# Agent modules — imported so route handlers can dispatch into them.
from agents import matchmaker, drafter, gap_analyzer, notifier

# Database / realtime client.
from db.client import supabase, broadcast_agent_status


app = FastAPI(title="Yojana API", version="0.1.0")

# CORS — wide open for local development. Tighten before production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Request / response models (placeholders — flesh out per route).
# ---------------------------------------------------------------------------

class MatchRequest(BaseModel):
    """User intake payload submitted from the frontend form."""
    pass


class NotifyRequest(BaseModel):
    """Payload describing which user/scheme to notify and how."""
    pass


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/health")
async def health() -> dict[str, str]:
    """Lightweight liveness probe."""
    pass


@app.post("/match")
async def match(payload: MatchRequest) -> dict[str, Any]:
    """Run the full match pipeline: matchmaker → drafter → gap_analyzer.

    Streams progress over the "agent-status" Realtime channel as it goes.
    """
    pass


@app.get("/community")
async def community() -> dict[str, Any]:
    """Return aggregated community signals for the dashboard heatmap."""
    pass


@app.post("/notify")
async def notify(payload: NotifyRequest) -> dict[str, Any]:
    """Trigger an outbound notification (email and/or Telegram)."""
    pass


# ---------------------------------------------------------------------------
# Realtime helper
# ---------------------------------------------------------------------------

async def broadcast(event: str, data: dict) -> None:
    """Thin wrapper around the Supabase Realtime broadcast helper.

    Kept here so route handlers can `await broadcast("matchmaker.start", {...})`
    without importing the db layer directly.
    """
    pass
