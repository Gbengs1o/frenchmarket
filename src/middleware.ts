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
        return null;
    }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get(COOKIE_NAME);
  const session = await verifySession(sessionCookie?.value);

  // Allow access to the login page itself
  if (pathname.startsWith('/admin/login')) {
    // If logged in, redirect away from login page to dashboard
    if (session) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return NextResponse.next();
  }

  // If trying to access any other admin page
  if (pathname.startsWith('/admin')) {
    if (!session) {
      // Not logged in, redirect to login page
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  // Match all admin routes (including the root /admin) except for API routes and static files
  matcher: ['/admin', '/admin/:path*'],
};
