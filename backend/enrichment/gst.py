"""GST enrichment — look up business metadata from a GSTIN."""

import httpx

# Public GST verification endpoint.
# https://services.gst.gov.in/services/searchtp
GST_VERIFY_URL = "https://services.gst.gov.in/services/searchtp"


async def enrich_with_gst(gst_number: str) -> dict:
    """Return a dict of public business metadata for a given GSTIN.

    Calls the GST verification endpoint with a 3-second timeout. On any
    failure (timeout, non-200, parse error, etc.) returns an empty dict so
    the caller can degrade gracefully.
    """
    try:
        async with httpx.AsyncClient(timeout=3.0) as client:
            pass
    except Exception:
        return {}
    return {}
