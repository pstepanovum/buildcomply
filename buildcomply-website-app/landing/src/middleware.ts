//=============================================================
// FILE: middleware.ts
//=============================================================
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl

  // Protected routes that require authentication AND verification
  const protectedRoutes = ['/dashboard', '/profile', '/settings', '/upgrade']

  // Check if the current path starts with any protected route
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))

  if (isProtectedRoute) {
    // Check for authentication cookie or token
    const authCookie = request.cookies.get('auth-token')

    if (!authCookie) {
      // Redirect to login if not authenticated
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Check if user is verified by calling Firestore
    try {
      const userId = authCookie.value

      // Make a request to check verification status
      const verificationResponse = await fetch(new URL('/api/check-verification', request.url), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId }),
      })

      if (!verificationResponse.ok) {
        // If API call fails, redirect to verify access
        const verifyUrl = new URL('/verify-access', request.url)
        return NextResponse.redirect(verifyUrl)
      }

      const { isVerified } = await verificationResponse.json()

      if (!isVerified) {
        // User is authenticated but not verified - redirect to verify access
        const verifyUrl = new URL('/verify-access', request.url)
        return NextResponse.redirect(verifyUrl)
      }
    } catch (error) {
      console.error('Verification check failed:', error)
      // If verification check fails, redirect to verify access for safety
      const verifyUrl = new URL('/verify-access', request.url)
      return NextResponse.redirect(verifyUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*', '/settings/:path*', '/upgrade/:path*'],
}
