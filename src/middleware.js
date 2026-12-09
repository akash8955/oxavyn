import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Protect all /velixa_admin_ops routes
  if (pathname.startsWith('/velixa_admin_ops')) {
    const token = request.cookies.get('auth_token');
    
    // If no token exists, redirect to home page as requested
    if (!token) {
      return NextResponse.redirect(new URL('/home', request.url));
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|icon|apple-icon|manifest.webmanifest|images/|sitemap.xml|robots.txt).*)',
  ],
};
