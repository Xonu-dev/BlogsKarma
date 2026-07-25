import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
