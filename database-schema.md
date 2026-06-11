# Creator DNA — Supabase Database Schema

Schema documentation for migrating the static MVP to Supabase. The frontend is already structured around a `DB.*` data layer in `script.js` — each stub maps 1:1 to a table below.

## Architecture overview

```
Frontend (static)             Supabase
─────────────────             ────────────────────────────
Auth.login()           →      supabase.auth.signInWithOAuth({ provider: 'twitter' })
DB.saveReport()        →      insert into reports
DB.logSearch()         →      insert into profile_searches
DB.logShare()          →      insert into shares
DB.getCredits()        →      select credits from users
Pricing checkout       →      Stripe webhook → insert into payments
Referral link (?ref=)  →      insert into referrals
```

---

## Tables

### `users`

Extends Supabase's built-in `auth.users` via a public profile table.

```sql
create table public.users (
  id            uuid primary key references auth.users(id) on delete cascade,
  x_handle      text unique not null,
  display_name  text,
  avatar_url    text,
  credits       integer not null default 0,        -- remaining paid analyses
  plan          text not null default 'free'
                check (plan in ('free','single','pack5','pack25','unlimited')),
  plan_expires  timestamptz,                        -- for unlimited monthly
  referred_by   uuid references public.users(id),
  created_at    timestamptz not null default now()
);
```

### `dna_types`

The 20 archetypes, seeded from `DNA_TYPES` in `script.js`.

```sql
create table public.dna_types (
  id          text primary key,                     -- 'philosopher', 'builder', ...
  name        text not null,                        -- 'The Philosopher'
  emoji       text,
  description text not null,
  strengths   jsonb not null default '[]',          -- ["Original frameworks", ...]
  weaknesses  jsonb not null default '[]',
  audience    jsonb not null default '[]',          -- audience match chips
  growth_rec  text not null,
  created_at  timestamptz not null default now()
);
```

### `reports`

One row per generated analysis (self or other).

```sql
create table public.reports (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.users(id) on delete cascade,
  target_handle  text not null,                     -- '@whoever' that was analyzed
  is_self        boolean not null default true,
  dna_type_id    text not null references public.dna_types(id),
  scores         jsonb not null,                    -- {"Writing Style": 82, ...}
  growth_score   integer not null check (growth_score between 0 and 100),
  top_traits     jsonb not null default '[]',
  posting_style  text,
  psych_signals  jsonb default '[]',
  comm_archetype text,
  audience_type  text,
  growth_pattern text,
  deep           jsonb,                             -- premium fields, null on free:
                                                    -- {influence, monetization,
                                                    --  brand_compat, community_power,
                                                    --  trust_score, growth_prediction}
  created_at     timestamptz not null default now()
);

create index reports_user_idx   on public.reports(user_id);
create index reports_target_idx on public.reports(target_handle);
```

### `profile_searches`

Every paid-analysis lookup, whether it converted or hit the paywall (funnel analytics).

```sql
create table public.profile_searches (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid references public.users(id) on delete set null,
  target_handle  text not null,
  unlocked       boolean not null default false,    -- credit spent?
  report_id      uuid references public.reports(id),
  created_at     timestamptz not null default now()
);

create index searches_target_idx on public.profile_searches(target_handle);
```

### `payments`

Written by a Stripe (or similar) webhook — never directly by the client.

```sql
create table public.payments (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.users(id),
  provider       text not null default 'stripe',
  provider_ref   text unique,                       -- Stripe payment intent id
  product        text not null
                 check (product in ('single','pack5','pack25','unlimited')),
  amount_cents   integer not null,
  currency       text not null default 'usd',
  credits_added  integer not null default 0,
  status         text not null default 'pending'
                 check (status in ('pending','paid','failed','refunded')),
  created_at     timestamptz not null default now()
);
```

### `shares`

Powers the virality loop and the "Most Shared Reports" leaderboard.

```sql
create table public.shares (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.users(id) on delete cascade,
  report_id   uuid not null references public.reports(id) on delete cascade,
  channel     text not null default 'x'
              check (channel in ('x','download','copy_link')),
  card_design text default 'violet'
              check (card_design in ('violet','electric','mono')),
  created_at  timestamptz not null default now()
);

create index shares_report_idx on public.shares(report_id);
```

### `referrals`

```sql
create table public.referrals (
  id            uuid primary key default gen_random_uuid(),
  referrer_id   uuid not null references public.users(id) on delete cascade,
  referred_id   uuid unique references public.users(id) on delete set null,
  ref_code      text not null,                      -- handle used in ?ref=
  converted     boolean not null default false,     -- signed up + ran a report
  reward_given  boolean not null default false,     -- +1 credit granted
  created_at    timestamptz not null default now()
);

create index referrals_referrer_idx on public.referrals(referrer_id);
```

---

## Row Level Security (RLS)

```sql
alter table public.users            enable row level security;
alter table public.reports          enable row level security;
alter table public.profile_searches enable row level security;
alter table public.payments         enable row level security;
alter table public.shares           enable row level security;
alter table public.referrals        enable row level security;
alter table public.dna_types        enable row level security;

-- users: read/update own row
create policy "own profile read"   on public.users   for select using (auth.uid() = id);
create policy "own profile update" on public.users   for update using (auth.uid() = id);

-- reports & searches & shares: owner only
create policy "own reports"  on public.reports          for all using (auth.uid() = user_id);
create policy "own searches" on public.profile_searches for all using (auth.uid() = user_id);
create policy "own shares"   on public.shares           for all using (auth.uid() = user_id);

-- payments: read-only to owner (writes come from service-role webhook)
create policy "own payments" on public.payments for select using (auth.uid() = user_id);

-- referrals: referrer can read their rows
create policy "own referrals" on public.referrals for select using (auth.uid() = referrer_id);

-- dna_types: public read
create policy "dna types public" on public.dna_types for select using (true);
```

Credit deduction and credit grants should run in a **Postgres function / Edge Function** (service role), never client-side:

```sql
create or replace function public.spend_credit(p_user uuid)
returns boolean language plpgsql security definer as $$
begin
  update public.users
     set credits = credits - 1
   where id = p_user
     and (credits > 0 or plan = 'unlimited');
  return found;
end $$;
```

---

## Leaderboard views

```sql
create view public.leaderboard_shares as
select r.target_handle, d.name as dna_type, count(s.id) as share_count
from shares s
join reports r on r.id = s.report_id
join dna_types d on d.id = r.dna_type_id
where s.created_at > now() - interval '7 days'
group by r.target_handle, d.name
order by share_count desc
limit 20;

create view public.leaderboard_types as
select d.name, count(*) as report_count,
       round(100.0 * count(*) / sum(count(*)) over (), 1) as pct
from reports r join dna_types d on d.id = r.dna_type_id
group by d.name
order by report_count desc;
```

---

## Migration checklist

1. Create Supabase project → run the SQL above in order (tables → RLS → functions → views).
2. Enable **Twitter/X OAuth** in Supabase Auth; replace `Auth.login()` in `script.js`.
3. Seed `dna_types` from the `DNA_TYPES` array (one-time script).
4. Replace `DB.*` stub bodies with `supabase.from(...)` calls (interfaces already match).
5. Add Stripe checkout + webhook → `payments` → `spend_credit` / credit grants.
6. Point the admin panel at aggregate views (protect behind an `is_admin` claim).

---

## Supabase-ready additions for the next integration pass

The MVP keeps using localStorage for now. When X OAuth and payments are connected, run these additions with the existing schema so credits and viral/share loops have first-class tables.

### `credits`

```sql
create table public.credits (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.users(id) on delete cascade,
  source         text not null
                 check (source in ('purchase','referral','admin_grant','spend','refund')),
  delta          integer not null,                 -- positive grant, negative spend
  balance_after  integer,
  payment_id     uuid references public.payments(id),
  referral_id    uuid references public.referrals(id),
  report_id      uuid references public.reports(id),
  note           text,
  created_at     timestamptz not null default now()
);

create index credits_user_idx on public.credits(user_id, created_at desc);

alter table public.credits enable row level security;
create policy "own credits" on public.credits for select using (auth.uid() = user_id);
```

### Integration notes

- X OAuth should map Supabase Auth identities to `public.users.x_handle`, `display_name`, and `avatar_url`.
- Payments should be written only from a server-side Stripe or Paddle webhook into `payments`, then mirrored into `credits`.
- Profile searches can be logged before payment; set `profile_searches.unlocked = true` only after a credit is spent and the deep report is attached.
- Shares should log both `x` intent clicks and `download` events so leaderboard views can support "Günün Karakteri", "Most Chaotic", and similar editorial/demo categories later.
- Referral rewards should be idempotent: mark `referrals.reward_given = true` and insert exactly one positive `credits` row.
