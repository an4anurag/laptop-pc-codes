# Frontend Quick Start
1. Create a .env file with:
VITE_SUPABASE_URL=https://your-supabase-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key

2. Install and run:
npm install
npm run dev

3. Supabase table SQL to create:
create table user_charts (
  id serial primary key,
  email text not null,
  chart_key text not null,
  values jsonb not null,
  updated_at timestamptz default now(),
  unique(email, chart_key)
);
