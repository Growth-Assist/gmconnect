import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

// TEMPORARILY DISABLED FOR TESTING - BYPASSING AUTH
export default function middleware(req: any) {
  // Allow all requests to pass through without authentication check
  return NextResponse.next()
}

// Original middleware code (commented out for testing):
// export default withAuth(
//   function middleware(req) {
//     // Add any additional middleware logic here
//     return NextResponse.next()
//   },
//   {
//     callbacks: {
//       authorized: ({ token }) => !!token,
//     },
//   }
// )

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/matchmaking/:path*',
    '/opportunities/:path*',
    '/perks/:path*',
    '/tenders/:path*',
    '/events/:path*',
    '/courses/:path*',
    '/messages/:path*',
    '/admin/:path*',
  ],
}

