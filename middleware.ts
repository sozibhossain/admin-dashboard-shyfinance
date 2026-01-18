import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const pathname = req.nextUrl.pathname

    // 1. Check if the user is trying to access admin routes
    if (pathname.startsWith('/admin')) {
      // 2. If they aren't an admin, send them to a "denied" page or home
      // Don't redirect to login here, 'authorized' callback handles that.
      if (token?.role !== 'admin') {
        return NextResponse.redirect(new URL('/', req.url)) 
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      // This logic runs BEFORE the middleware function above
      authorized: ({ token }) => {
        // If this returns false, NextAuth automatically redirects to pages.signIn
        return !!token
      },
    },
    pages: {
      signIn: '/auth/login',
    },
  }
)

export const config = {
  // Ensure the matcher catches all admin paths correctly
  matcher: ['/admin/:path*'],
}