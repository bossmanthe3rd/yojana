# Yojana

Yojana is a universal Indian government scheme discovery and application platform that helps citizens find schemes they qualify for and prepares ready-to-submit application drafts. It combines an LLM-powered matchmaker, a gap analyzer for near-miss eligibility, and a community signals layer that surfaces what other people in your demographic are getting matched with.

## Tech stack

- **Backend:** FastAPI, Python 3.11+, asyncio
- **LLM:** Gemini or Anthropic (configurable via `LLM_PROVIDER`)
- **Database / Realtime:** Supabase (Postgres + pgvector + Realtime)
- **Ingestion:** Playwright (scraping), pgvector embeddings
- **PDF generation:** WeasyPrint + Jinja2
- **Notifications:** Resend (email), Telegram bot
- **Frontend:** Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Maps:** react-simple-maps

## Setup

1. Clone the repository.
2. Copy environment templates and fill in your own API keys:
   - `cp backend/.env.example backend/.env`
   - `cp frontend/.env.local.example frontend/.env.local`
3. Install backend dependencies:
   ```
   cd backend
   pip install -r requirements.txt
   ```
4. Install frontend dependencies:
   ```
   cd frontend
   npm install
   ```
5. In the Supabase SQL editor, run `backend/db/schema.sql` to create all tables and indexes (the script enables the `vector` extension for pgvector).
6. Start the backend:
   ```
   cd backend
   uvicorn main:app --reload
   ```
7. Start the frontend (in another terminal):
   ```
   cd frontend
   npm run dev
   ```

## Working in parallel

The repository is structured so four teammates can work without blocking each other:

- **Backend / agents teammate** works in `backend/agents/`, `backend/pdf/`, `backend/outreach/`.
- **Data ingestion teammate** works in `backend/ingestion/` and `backend/db/`.
- **Frontend teammate** works in `frontend/`.
- **Enrichment / community teammate** works in `backend/enrichment/` and `backend/community/`.

Each teammate copies `.env.example` to `.env` and fills in only the API keys they personally have access to.
