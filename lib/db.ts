import mysql, { type RowDataPacket } from 'mysql2/promise';

export type Blog = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  category: string | null;
  image_url: string | null;
  author: string;
  read_time: number | null;
  content: string;
  excerpt: string | null;
  tags: string[] | null;
  published_at: string;
  created_at: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  created_at: string;
};

export type Tag = {
  id: string;
  name: string;
  slug: string;
  created_at: string;
};

export type AdminRecord = {
  id: string;
  email: string;
  password_hash: string;
  name: string | null;
};

export type BlogInput = {
  title: string;
  slug: string;
  subtitle?: string | null;
  category?: string | null;
  author?: string;
  image_url?: string | null;
  read_time?: number;
  excerpt?: string | null;
  content: string;
  tags?: string[] | null;
  published_at?: string;
};

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'karma_ayurveda',
  waitForConnections: true,
  connectionLimit: 5,
  decimalNumbers: true,
});

type RawRow = Record<string, any>;

function parseJson<T>(value: unknown): T | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }
  return value as T;
}

function normalizeDate(value: unknown, fallback?: string): string {
  if (!value) return fallback ?? new Date().toISOString();
  if (typeof value === 'string') return value;
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function mapBlogRow(row: RawRow): Blog {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    subtitle: row.subtitle ?? null,
    category: row.category ?? null,
    image_url: row.image_url ?? null,
    author: String(row.author || 'Dr. Puneet Dhawan'),
    read_time: row.read_time == null ? null : Number(row.read_time),
    content: String(row.content),
    excerpt: row.excerpt ?? null,
    tags: parseJson<string[]>(row.tags) ?? null,
    published_at: normalizeDate(row.published_at, row.created_at ? normalizeDate(row.created_at) : undefined),
    created_at: normalizeDate(row.created_at),
  };
}

function mapCategoryRow(row: RawRow): Category {
  return {
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    created_at: normalizeDate(row.created_at),
  };
}

function mapTagRow(row: RawRow): Tag {
  return {
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    created_at: normalizeDate(row.created_at),
  };
}

async function safeQuery<T>(query: string, params: unknown[] = [], mapper?: (row: RawRow) => T): Promise<T[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(query, params);
    return (rows as RawRow[]).map((row) => (mapper ? mapper(row) : (row as unknown as T)));
  } catch (error) {
    console.error('[db] query failed:', query, error);
    return [];
  }
}

async function safeOne<T>(query: string, params: unknown[] = [], mapper?: (row: RawRow) => T): Promise<T | null> {
  const rows = await safeQuery(query, params, mapper);
  return rows.length > 0 ? rows[0] : null;
}

// ── Blogs ──

export async function getBlogs(): Promise<Blog[]> {
  return safeQuery('SELECT * FROM blogs ORDER BY created_at DESC', [], mapBlogRow);
}

export async function getPublishedBlogs(): Promise<Blog[]> {
  return safeQuery('SELECT * FROM blogs ORDER BY published_at DESC', [], mapBlogRow);
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  return safeOne('SELECT * FROM blogs WHERE slug = ? LIMIT 1', [slug], mapBlogRow);
}

export async function getBlogById(id: string): Promise<Blog | null> {
  return safeOne('SELECT * FROM blogs WHERE id = ? LIMIT 1', [id], mapBlogRow);
}

export async function getRelatedBlogs(currentSlug: string, limit = 5): Promise<Blog[]> {
  return safeQuery(
    'SELECT * FROM blogs WHERE slug <> ? ORDER BY published_at DESC LIMIT ?',
    [currentSlug, limit],
    mapBlogRow
  );
}

export async function createBlog(input: BlogInput): Promise<string | null> {
  try {
    const id = crypto.randomUUID();
    await pool.execute(
      `INSERT INTO blogs (id, slug, title, subtitle, category, image_url, author, read_time, content, excerpt, tags, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        input.slug,
        input.title,
        input.subtitle ?? null,
        input.category ?? null,
        input.image_url ?? null,
        input.author || 'Dr. Puneet Dhawan',
        input.read_time ?? 5,
        input.content,
        input.excerpt ?? null,
        JSON.stringify(input.tags ?? []),
        input.published_at ?? new Date().toISOString(),
      ]
    );
    return id;
  } catch (error) {
    console.error('[db] createBlog failed:', error);
    return null;
  }
}

export async function updateBlog(id: string, input: BlogInput): Promise<boolean> {
  try {
    await pool.execute(
      `UPDATE blogs SET slug = ?, title = ?, subtitle = ?, category = ?, image_url = ?, author = ?,
        read_time = ?, content = ?, excerpt = ?, tags = ?, published_at = ? WHERE id = ?`,
      [
        input.slug,
        input.title,
        input.subtitle ?? null,
        input.category ?? null,
        input.image_url ?? null,
        input.author || 'Dr. Puneet Dhawan',
        input.read_time ?? 5,
        input.content,
        input.excerpt ?? null,
        JSON.stringify(input.tags ?? []),
        input.published_at ?? new Date().toISOString(),
        id,
      ]
    );
    return true;
  } catch (error) {
    console.error('[db] updateBlog failed:', error);
    return false;
  }
}

export async function deleteBlog(id: string): Promise<boolean> {
  try {
    await pool.execute('DELETE FROM blogs WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('[db] deleteBlog failed:', error);
    return false;
  }
}

export async function getAdminByEmail(email: string): Promise<AdminRecord | null> {
  return safeOne(
    'SELECT id, email, password_hash, name FROM admins WHERE LOWER(email) = LOWER(?) LIMIT 1',
    [email],
    (row) => ({
      id: String(row.id),
      email: String(row.email),
      password_hash: String(row.password_hash),
      name: row.name ?? null,
    })
  );
}

// ── Categories ──

export async function getCategories(): Promise<Category[]> {
  return safeQuery('SELECT * FROM categories ORDER BY name ASC', [], mapCategoryRow);
}

export async function createCategory(name: string, slug: string): Promise<string | null> {
  try {
    const id = crypto.randomUUID();
    await pool.execute('INSERT INTO categories (id, name, slug) VALUES (?, ?, ?)', [id, name, slug]);
    return id;
  } catch (error) {
    console.error('[db] createCategory failed:', error);
    return null;
  }
}

export async function updateCategory(id: string, name: string, slug: string): Promise<boolean> {
  try {
    await pool.execute('UPDATE categories SET name = ?, slug = ? WHERE id = ?', [name, slug, id]);
    return true;
  } catch (error) {
    console.error('[db] updateCategory failed:', error);
    return false;
  }
}

export async function deleteCategory(id: string): Promise<boolean> {
  try {
    await pool.execute('DELETE FROM categories WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('[db] deleteCategory failed:', error);
    return false;
  }
}

// ── Tags ──

export async function getTags(): Promise<Tag[]> {
  return safeQuery('SELECT * FROM tags ORDER BY name ASC', [], mapTagRow);
}

export async function createTag(name: string, slug: string): Promise<string | null> {
  try {
    const id = crypto.randomUUID();
    await pool.execute('INSERT INTO tags (id, name, slug) VALUES (?, ?, ?)', [id, name, slug]);
    return id;
  } catch (error) {
    console.error('[db] createTag failed:', error);
    return null;
  }
}

export async function updateTag(id: string, name: string, slug: string): Promise<boolean> {
  try {
    await pool.execute('UPDATE tags SET name = ?, slug = ? WHERE id = ?', [name, slug, id]);
    return true;
  } catch (error) {
    console.error('[db] updateTag failed:', error);
    return false;
  }
}

export async function deleteTag(id: string): Promise<boolean> {
  try {
    await pool.execute('DELETE FROM tags WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('[db] deleteTag failed:', error);
    return false;
  }
}
