// export const runtime = 'nodejs';

// import { NextResponse } from 'next/server';
// import { verifyToken } from './lib/auth';

// export function middleware(req) {
//   const { pathname } = req.nextUrl;
//   // skip public and api
//   if (pathname.startsWith('/api') || ['/', '/login', '/register'].includes(pathname)) {
//     return NextResponse.next();
//   }
//   const token = req.cookies.get('token')?.value;
//   console.log("Token from cookie:", token);
//     const user = token && verifyToken(token);
//   if (!user) {
//     // not logged in → to login
//     return NextResponse.redirect(new URL('/login', req.url));
//   }
//   if (pathname.startsWith('/admin') && user.role !== 'admin') {
//     // forbidden
//     return NextResponse.redirect(new URL('/dashboard', req.url));
//   }
//   return NextResponse.next();
// }

// // apply to all routes
// export const config = { matcher: ['/((?!_next).*)'] };



import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch (err) {
    console.error('❌ Middleware token verification failed:', err.message);
    return null;
  }
}

export async function middleware(req) {
  const token = req.cookies.get('token')?.value;
  const pathname = req.nextUrl.pathname;

  // Allow public pages
  if (
    pathname === '/' ||
    pathname.startsWith('/api') ||
    pathname === '/login' ||
    pathname === '/register'
  ) {
    return NextResponse.next();
  }

  const user = token ? await verifyToken(token) : null;

  if (!user) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (pathname.startsWith('/admin') && user.role !== 'admin') {
    const url = new URL('/dashboard', req.url);
    url.searchParams.set('unauthorized', 'true');
    return NextResponse.redirect(url);
  }
  

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|favicon.ico).*)'],
};
