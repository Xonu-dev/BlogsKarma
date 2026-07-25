import mysql, { type Pool, type RowDataPacket, type ResultSetHeader } from 'mysql2/promise';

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
  published_at: string;
  created_at: string;
};

let pool: Pool | null = null;
let connectWarned = false;

function getPool(): Pool {
  if (pool) return pool;

  pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
  });

  return pool;
}

export async function isDbReady(): Promise<boolean> {
  try {
    const conn = await getPool().getConnection();
    try {
      await conn.query('SELECT 1');
      return true;
    } finally {
      conn.release();
    }
  } catch (err) {
    if (!connectWarned) {
      console.error('[db] MySQL connection failed:', err instanceof Error ? err.message : err);
      connectWarned = true;
    }
    return false;
  }
}

export async function getBlogs(): Promise<Blog[]> {
  if (!(await isDbReady())) return [];
  const [rows] = await getPool().query<RowDataPacket[]>(
    'SELECT * FROM blogs ORDER BY created_at DESC'
  );
  return rows as unknown as Blog[];
}

export async function getPublishedBlogs(): Promise<Blog[]> {
  if (!(await isDbReady())) return [];
  const [rows] = await getPool().query<RowDataPacket[]>(
    'SELECT * FROM blogs ORDER BY published_at DESC'
  );
  return rows as unknown as Blog[];
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  if (!(await isDbReady())) return null;
  const [rows] = await getPool().query<RowDataPacket[]>(
    'SELECT * FROM blogs WHERE slug = ? LIMIT 1',
    [slug]
  );
  return (rows[0] as unknown as Blog) || null;
}

export async function getBlogById(id: string): Promise<Blog | null> {
  if (!(await isDbReady())) return null;
  const [rows] = await getPool().query<RowDataPacket[]>(
    'SELECT * FROM blogs WHERE id = ? LIMIT 1',
    [id]
  );
  return (rows[0] as unknown as Blog) || null;
}

export async function getRelatedBlogs(currentSlug: string, limit = 5): Promise<Blog[]> {
  if (!(await isDbReady())) return [];
  const [rows] = await getPool().query<RowDataPacket[]>(
    'SELECT * FROM blogs WHERE slug <> ? ORDER BY published_at DESC LIMIT ?',
    [currentSlug, limit]
  );
  return rows as unknown as Blog[];
}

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
  published_at?: string;
};

export async function createBlog(input: BlogInput): Promise<string | null> {
  if (!(await isDbReady())) return null;
  const id = randomId();
  const [result] = await getPool().query<ResultSetHeader>(
    `INSERT INTO blogs
      (id, slug, title, subtitle, category, image_url, author, read_time, content, excerpt, published_at, created_at)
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
      input.published_at || new Date().toISOString(),
      new Date().toISOString(),
    ]
  );
  return result.affectedRows > 0 ? id : null;
}

export async function updateBlog(id: string, input: BlogInput): Promise<boolean> {
  if (!(await isDbReady())) return false;
  const [result] = await getPool().query<ResultSetHeader>(
    `UPDATE blogs SET
       slug = ?, title = ?, subtitle = ?, category = ?, image_url = ?,
       author = ?, read_time = ?, content = ?, excerpt = ?, published_at = ?
     WHERE id = ?`,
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
      input.published_at || new Date().toISOString(),
      id,
    ]
  );
  return result.affectedRows > 0;
}

export async function deleteBlog(id: string): Promise<boolean> {
  if (!(await isDbReady())) return false;
  const [result] = await getPool().query<ResultSetHeader>(
    'DELETE FROM blogs WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
}

function randomId(): string {
  const chars = 'abcdef0123456789';
  let s = '';
  for (let i = 0; i < 32; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20)}`;
}
