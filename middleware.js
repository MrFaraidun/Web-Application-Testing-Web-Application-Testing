import { NextResponse } from 'next/server';

const PUBLIC_PATHS = ['/', '/login', '/api/auth/login'];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path)) || pathname.startsWith('/_next')) {
    return NextResponse.next();
  }

  const token =
    request.headers.get('authorization')?.replace('Bearer ', '') || request.cookies.get('token')?.value;

  // Vulnerability: We only check if a token exists and do NOT verify signature or claims
  if (!token) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)']
};
