"""Notifier agent — outbound email and Telegram alerts."""

from typing import Any


async def send_match_email(user_email: str, matches: list, pdf_urls: list) -> None:
    """Send the user their match summary plus links to the generated PDFs.

    Uses Resend under the hood (RESEND_API_KEY).
    """
    pass


async def send_telegram_alert(chat_id: str, message: str) -> None:
    """Push a short alert to the user via Telegram (TELEGRAM_BOT_TOKEN)."""
    pass
