//=============================================================
// FILE: middleware.ts
//=============================================================
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl

  // Protected routes that require authentication AND verification
  const protectedRoutes = ['/dashboard', '/profile', '/settings', '/upgrade']

  // API routes that require paid subscription (not free)
  const premiumApiRoutes = ['/api/analyze-permit', '/api/upload-file']

  // Dashboard routes that require subscription check
  const dashboardRoutes = ['/dashboard']

  // Check if the current path starts with any protected route
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))
  const isPremiumApiRoute = premiumApiRoutes.some((route) => pathname.startsWith(route))
  const isDashboardRoute = dashboardRoutes.some((route) => pathname.startsWith(route))

  if (isProtectedRoute || isPremiumApiRoute) {
    // Check for authentication cookie or token
    const authCookie = request.cookies.get('auth-token')

    if (!authCookie) {
      if (isPremiumApiRoute) {
        // Return 401 for API routes
        return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
      }
      // Redirect to login for page routes
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Check verification and subscription status
    try {
      const userId = authCookie.value

      // Check both verification and subscription status
      const verificationResponse = await fetch(new URL('/api/validate-user', request.url), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ uid: userId }),
      })

      if (!verificationResponse.ok) {
        if (isPremiumApiRoute) {
          return NextResponse.json({ error: 'User validation failed' }, { status: 403 })
        }
        const verifyUrl = new URL('/verify-access', request.url)
        return NextResponse.redirect(verifyUrl)
      }

      const { exists, isVerified } = await verificationResponse.json()

      if (!exists || !isVerified) {
        if (isPremiumApiRoute) {
          return NextResponse.json({ error: 'User verification required' }, { status: 403 })
        }
        const verifyUrl = new URL('/verify-access', request.url)
        return NextResponse.redirect(verifyUrl)
      }

      // For premium API routes, check if user is free
      if (isPremiumApiRoute) {
        // Get user subscription tier from database
        const subscriptionResponse = await fetch(new URL('/api/check-subscription', request.url), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userId }),
        })

        if (!subscriptionResponse.ok) {
          return NextResponse.json({ error: 'Subscription validation failed' }, { status: 403 })
        }

        const { tier, hasAccess } = await subscriptionResponse.json()

        // Block free users from premium APIs
        if (!hasAccess || tier === 'free') {
          return NextResponse.json(
            {
              error: 'Premium subscription required',
              currentTier: tier,
              upgradeRequired: true,
            },
            { status: 402 }, // Payment Required
          )
        }
      }

      // For dashboard routes, add subscription info to headers for faster client-side access
      if (isDashboardRoute) {
        const subscriptionResponse = await fetch(new URL('/api/check-subscription', request.url), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userId }),
        })

        if (subscriptionResponse.ok) {
          const { tier, hasAccess } = await subscriptionResponse.json()

          // Create response with subscription headers
          const response = NextResponse.next()
          response.headers.set('x-user-tier', tier)
          response.headers.set('x-has-access', hasAccess.toString())

          return response
        }
      }
    } catch (error) {
      console.error('Middleware validation failed:', error)

      if (isPremiumApiRoute) {
        return NextResponse.json({ error: 'Internal validation error' }, { status: 500 })
      }

      const verifyUrl = new URL('/verify-access', request.url)
      return NextResponse.redirect(verifyUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/settings/:path*',
    '/upgrade/:path*',
    '/api/analyze-permit/:path*',
    '/api/upload-file/:path*',
  ],
}
