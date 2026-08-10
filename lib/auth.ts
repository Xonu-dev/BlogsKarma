import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { getAdminByEmail } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'karma-ayurveda-admin-secret-change-me';
const SESSION_DURATION = 6 * 60 * 60; // 6 hours in seconds
const COOKIE_NAME = 'admin_token';

export type AdminPayload = {
  id: string;
  email: string;
  name: string | null;
};

export function signToken(payload: AdminPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: SESSION_DURATION });
}

export function verifyToken(token: string): AdminPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AdminPayload;
  } catch {
    return null;
  }
}

export async function authenticateAdmin(email: string, password: string): Promise<AdminPayload | null> {
  const admin = await getAdminByEmail(email);
  if (!admin) return null;

  const match = await bcrypt.compare(password, admin.password_hash);
  if (!match) return null;

  return { id: admin.id, email: admin.email, name: admin.name };
}

export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_DURATION,
    path: '/',
  });
}

export async function clearAuthCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getAuthFromCookie(): Promise<AdminPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export { COOKIE_NAME, SESSION_DURATION };
