import { NextResponse } from 'next/server';
import { verifyToken } from './lib/auth';

export function middleware(req) {
  const { pathname } = req.nextUrl;
  // skip public and api
  if (pathname.startsWith('/api') || ['/', '/login', '/register'].includes(pathname)) {
    return NextResponse.next();
  }
  const token = req.cookies.get('token')?.value;
  const user = token && verifyToken(token);
  if (!user) {
    // not logged in → to login
    return NextResponse.redirect(new URL('/login', req.url));
  }
  if (pathname.startsWith('/admin') && user.role !== 'admin') {
    // forbidden
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }
  return NextResponse.next();
}

// apply to all routes
export const config = { matcher: ['/((?!_next).*)'] };
