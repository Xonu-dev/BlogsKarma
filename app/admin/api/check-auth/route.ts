import { NextResponse } from 'next/server';
import { getAuthFromCookie } from '@/lib/auth';

export async function GET() {
  const admin = await getAuthFromCookie();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, admin: { email: admin.email, name: admin.name } });
}
