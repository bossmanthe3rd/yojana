"""PDF generator — render Jinja2 templates to PDF via WeasyPrint."""

from typing import Any


async def render_application_draft(scheme: dict, draft: dict, user_profile: dict) -> bytes:
    """Render a 'draft' style PDF (filled-in narrative application)."""
    pass


async def render_print_submit(scheme: dict, user_profile: dict) -> bytes:
    """Render a 'print-and-submit' PDF resembling the official form."""
    pass


async def upload_pdf(pdf_bytes: bytes, filename: str) -> str:
    """Upload a generated PDF to Supabase Storage and return its public URL."""
    pass
