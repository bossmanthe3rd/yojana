-- Yojana database schema.
-- Run inside the Supabase SQL editor as the project owner.

-- Required extensions ------------------------------------------------------
create extension if not exists "vector";
create extension if not exists "pgcrypto";

-- Tables -------------------------------------------------------------------

create table if not exists schemes (
    id text primary key,
    name text not null,
    short_name text,
    ministry text,
    category text,
    sub_category text,
    beneficiary_type text[],
    max_amount_inr bigint,
    description text,
    eligibility jsonb,
    required_documents text[],
    state text default 'all_india',
    deadline text,
    apply_url text,
    pdf_type text default 'draft',
    last_verified timestamp default now(),
    embedding vector(768)
);

create table if not exists users (
    id uuid primary key default gen_random_uuid(),
    created_at timestamp default now(),
    email text not null,
    beneficiary_type text,
    state text,
    age_group text,
    income_bracket text,
    help_categories text[],
    gst_number text,
    company_name text,
    telegram_chat_id text
);

create table if not exists matches (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references users(id),
    scheme_id text references schemes(id),
    match_rank int,
    verdict text,
    why_you_qualify text,
    one_thing_to_check text,
    created_at timestamp default now()
);

create table if not exists gaps (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references users(id),
    scheme_id text references schemes(id),
    blocking_condition text,
    gap_type text,
    fix_required text,
    time_to_eligible text,
    alternative_scheme_id text,
    recommended_action text
);

create table if not exists community_signals (
    id uuid primary key default gen_random_uuid(),
    created_at timestamp default now(),
    beneficiary_type text,
    category text,
    state text,
    age_group text,
    income_bracket text,
    schemes_matched text[],
    had_gaps boolean,
    gap_types text[]
);

create table if not exists notifications_pending (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references users(id),
    scheme_id text,
    notification_type text,
    created_at timestamp default now(),
    sent boolean default false
);

create table if not exists outreach_sent (
    id uuid primary key default gen_random_uuid(),
    identifier text,
    beneficiary_type text,
    state text,
    schemes_count int,
    sent_at timestamp default now()
);

-- Indexes ------------------------------------------------------------------

create index if not exists schemes_embedding_ivfflat
    on schemes
    using ivfflat (embedding vector_cosine_ops)
    with (lists = 20);

create index if not exists schemes_category_idx
    on schemes (category);

create index if not exists schemes_state_idx
    on schemes (state);

create index if not exists schemes_beneficiary_type_gin
    on schemes
    using gin (beneficiary_type);
