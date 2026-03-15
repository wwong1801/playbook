# Personal Playbook

A React + Vite app backed by Supabase for managing your personal playbook: areas, plays, versions, and metrics.

## Setup

1. **Install dependencies** (already done if you ran `npm install`):
   ```bash
   npm install
   ```

2. **Supabase credentials**  
   Copy `.env.example` to `.env` and fill in your project values from [Supabase Dashboard](https://app.supabase.com) → your project → **Settings** → **API**:
   - `VITE_SUPABASE_URL` — Project URL
   - `VITE_SUPABASE_ANON_KEY` — anon/public key

3. **Database schema**  
   Your Supabase project should have these tables (column names and types below). Create them in the SQL editor if needed.

   - **areas**: `id` (uuid, primary key, default `gen_random_uuid()`), `name` (text), `order` (int), `open` (boolean, default true)
   - **plays**: `id` (uuid, primary key, default `gen_random_uuid()`), `area_id` (uuid, nullable, references areas), `order` (int), `title` (text), `goal` (text), `metric` (text, nullable), `created_at` (date)
   - **versions**: `id` (uuid, primary key, default `gen_random_uuid()`), `play_id` (uuid, references plays), `approach` (text), `why` (text), `date` (date), `current` (boolean)
   - **metrics**: `id` (uuid, primary key, default `gen_random_uuid()`), `play_id` (uuid, references plays), `label` (text), `value` (text), `date` (date)

   Enable Row Level Security (RLS) and add policies so the anon key can select/insert/update/delete as needed for your app.

4. **Run the app**:
   ```bash
   npm run dev
   ```
   Open the URL shown (e.g. http://localhost:5173).

## Scripts

- `npm run dev` — start dev server
- `npm run build` — build for production
- `npm run preview` — preview production build

## Project layout

- `src/App.jsx` — main state and routing (list vs detail)
- `src/lib/supabase.js` — Supabase client (reads from `.env`)
- `src/lib/api.js` — all Supabase calls (areas, plays, versions, metrics)
- `src/components/` — ListView, DetailView, PlayForm, AreaBlock, PlayCard, etc.
