import { NextRequest, NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'karma-ayurveda-admin-secret-change-me';
const COOKIE_NAME = 'admin_token';

async function verifyToken(token: string): Promise<boolean> {
  try {
    const encoder = new TextEncoder();
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      encoder.encode(JWT_SECRET),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const tokenParts = token.split('.');
    if (tokenParts.length !== 3) return false;

    const [header, payload, signature] = tokenParts;
    const signedData = `${header}.${payload}`;
    const signatureBytes = Uint8Array.from(atob(signature), (c) => c.charCodeAt(0));

    return await crypto.subtle.verify(
      'HMAC',
      cryptoKey,
      signatureBytes,
      encoder.encode(signedData)
    );
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith('/admin')) {
    return NextResponse.next();
  }

  if (pathname === '/admin/login' || pathname === '/admin/api/login') {
    const token = request.cookies.get(COOKIE_NAME)?.value;
    if (token) {
      const valid = await verifyToken(token);
      if (valid) {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
    }
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  const valid = await verifyToken(token);
  if (!valid) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
