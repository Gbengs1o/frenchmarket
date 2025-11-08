'use server';
import { NextResponse, type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'default-secret-for-admin-auth-must-be-long-and-secure');
const COOKIE_NAME = 'admin_session';

async function verifySession(token: string | undefined) {
    if (!token) return null;
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload;
    } catch (error) {
        console.warn('Session verification failed:', error);
        return null;
    }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get(COOKIE_NAME);
  const session = await verifySession(sessionCookie?.value);

  const isLoginPage = pathname.startsWith('/admin/login');

  if (isLoginPage) {
    // If the user is logged in and tries to access the login page,
    // redirect them to the admin dashboard.
    if (session) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    // Otherwise, allow them to see the login page.
    return NextResponse.next();
  }

  // For any other page under /admin, check for a session.
  // If there's no session, redirect to the login page.
  if (!session) {
    // To prevent redirect loops, we store the originally requested URL.
    const requestedPage = request.nextUrl.pathname;
    const url = request.nextUrl.clone();
    url.pathname = '/admin/login';
    url.searchParams.set('redirectedFrom', requestedPage);
    
    return NextResponse.redirect(url);
  }

  // If a session exists, allow the request to proceed.
  return NextResponse.next();
}

export const config = {
  // This matcher protects all routes under /admin, including the root /admin page itself.
  matcher: ['/admin/:path*'],
};
