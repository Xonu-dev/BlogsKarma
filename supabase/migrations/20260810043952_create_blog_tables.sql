/*
# Create blogs, categories, and tags tables

1. New Tables
- `categories`: stores blog categories (e.g. "Kidney Health", "Diabetes"). Columns: id (uuid PK), name (text, unique, not null), slug (text, unique, not null), created_at (timestamptz).
- `tags`: stores blog tags. Columns: id (uuid PK), name (text, unique, not null), slug (text, unique, not null), created_at (timestamptz).
- `blogs`: stores blog posts. Columns: id (uuid PK), slug (text, unique, not null), title (text, not null), subtitle (text, nullable), category (text, nullable — stores category name for backward compat), image_url (text, nullable), author (text, not null default 'Dr. Puneet Dhawan'), read_time (int, nullable default 5), content (text, not null), excerpt (text, nullable), tags (text[], nullable — array of tag name strings), published_at (timestamptz, nullable), created_at (timestamptz, default now()).

2. Security
- Enable RLS on all three tables.
- Policies: authenticated users get full CRUD (admin panel requires login). Anon + authenticated get SELECT on blogs and categories so the public site can read them. Tags: anon + authenticated SELECT, authenticated CRUD.

3. Notes
- The `blogs` table uses `category` as a text column storing the category name (not a FK) to keep the existing app code working with minimal changes.
- The `tags` column on `blogs` is a text array (text[]) storing tag name strings.
- Auth is handled via Supabase Auth (email/password). The admin panel will require an authenticated session.
*/

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_categories" ON categories;
CREATE POLICY "anon_select_categories" ON categories FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_categories" ON categories;
CREATE POLICY "auth_insert_categories" ON categories FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_categories" ON categories;
CREATE POLICY "auth_update_categories" ON categories FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_categories" ON categories;
CREATE POLICY "auth_delete_categories" ON categories FOR DELETE
  TO authenticated USING (true);

-- Tags table
CREATE TABLE IF NOT EXISTS tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tags ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_tags" ON tags;
CREATE POLICY "anon_select_tags" ON tags FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_tags" ON tags;
CREATE POLICY "auth_insert_tags" ON tags FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_tags" ON tags;
CREATE POLICY "auth_update_tags" ON tags FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_tags" ON tags;
CREATE POLICY "auth_delete_tags" ON tags FOR DELETE
  TO authenticated USING (true);

-- Blogs table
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
  tags text[] DEFAULT '{}',
  published_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_blogs" ON blogs;
CREATE POLICY "anon_select_blogs" ON blogs FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_blogs" ON blogs;
CREATE POLICY "auth_insert_blogs" ON blogs FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_blogs" ON blogs;
CREATE POLICY "auth_update_blogs" ON blogs FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_blogs" ON blogs;
CREATE POLICY "auth_delete_blogs" ON blogs FOR DELETE
  TO authenticated USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS blogs_category_idx ON blogs (category);
CREATE INDEX IF NOT EXISTS blogs_published_at_idx ON blogs (published_at);