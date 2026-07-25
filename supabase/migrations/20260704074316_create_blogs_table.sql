/*
# Create blogs table

1. New Tables
   - `blogs`
     - `id` (uuid, primary key)
     - `slug` (text, unique) — URL-friendly identifier
     - `title` (text, not null)
     - `subtitle` (text)
     - `category` (text) — e.g. "Kidney Health", "Diabetes", "Joint Health"
     - `image_url` (text)
     - `author` (text, default 'Dr. Puneet Dhawan')
     - `read_time` (int) — estimated minutes
     - `content` (text, not null) — full HTML/markdown body
     - `excerpt` (text) — short summary for listing cards
     - `published_at` (timestamptz)
     - `created_at` (timestamptz)

2. Security
   - Enable RLS on `blogs`.
   - Allow anon + authenticated SELECT (public blog reading).
   - Allow anon + authenticated INSERT/UPDATE/DELETE for this single-tenant no-auth app.
*/

CREATE TABLE IF NOT EXISTS blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  subtitle text,
  category text,
  image_url text,
  author text NOT NULL DEFAULT 'Dr. Puneet Dhawan',
  read_time int DEFAULT 5,
  content text NOT NULL,
  excerpt text,
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_blogs" ON blogs;
CREATE POLICY "anon_select_blogs" ON blogs FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_blogs" ON blogs;
CREATE POLICY "anon_insert_blogs" ON blogs FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_blogs" ON blogs;
CREATE POLICY "anon_update_blogs" ON blogs FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_blogs" ON blogs;
CREATE POLICY "anon_delete_blogs" ON blogs FOR DELETE
TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS blogs_slug_idx ON blogs (slug);
CREATE INDEX IF NOT EXISTS blogs_category_idx ON blogs (category);
CREATE INDEX IF NOT EXISTS blogs_published_at_idx ON blogs (published_at DESC);
