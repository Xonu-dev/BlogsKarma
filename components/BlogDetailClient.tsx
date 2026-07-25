'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Blog } from '@/lib/supabase';
import { format } from 'date-fns';

type Props = {
  blog: Blog;
  related: Blog[];
};

export default function BlogDetailClient({ blog, related }: Props) {
  return null;
}
