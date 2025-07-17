//=======================================================
// FILE: (dashboard)/dashboard/layout.tsx
//=======================================================

'use client'

import { useEffect, useState } from 'react'
import type { FC } from 'react'

import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import { useRouter } from 'next/navigation'

import DashboardNavbar from '@/app/(dashboard)/components/layout/dashboard-navbar'
import { DashboardFooter } from '@/app/(dashboard)/components/layout/footer'
import UpgradeModal from '@/app/(dashboard)/components/modals/upgrade-modal'
import { ThemeProvider } from '@/app/(landing)/components/theme-provider'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'

import '../../(landing)/(main)/globals.css'

const dmSans = localFont({
  src: [
    {
      path: '../../../../fonts/dm-sans/DMSans-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../../fonts/dm-sans/DMSans-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../../../fonts/dm-sans/DMSans-SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

interface DashboardContentProps {
  children: React.ReactNode
}

const DashboardContent: FC<DashboardContentProps> = ({ children }): React.ReactElement | null => {
  const { user, userProfile, loading, logout } = useAuth()
  const router = useRouter()
  const [subscriptionState, setSubscriptionState] = useState<'loading' | 'free' | 'paid'>('loading')

  // Check subscription status immediately when user and profile are available
  useEffect(() => {
    const checkSubscription = async (): Promise<void> => {
      if (!user || !userProfile) {
        return
      }

      try {
        const response = await fetch('/api/check-subscription', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userId: user.uid }),
        })

        if (response.ok) {
          const { hasAccess, tier } = await response.json()
          const isUserFree = !hasAccess || tier === 'free'

          setSubscriptionState(isUserFree ? 'free' : 'paid')
          console.warn('Subscription check:', { hasAccess, tier, isUserFree })
        } else {
          // If API fails, assume free user for safety
          setSubscriptionState('free')
          console.warn('API failed, assuming free user')
        }
      } catch (error) {
        console.error('Failed to check subscription:', error)
        // If API fails, assume free user for safety
        setSubscriptionState('free')
      }
    }

    checkSubscription()
  }, [user, userProfile])

  // Redirect to login if not authenticated
  useEffect((): void => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  const handleUpgrade = (): void => {
    window.location.href = '/upgrade'
  }

  const handleSignOut = async (): Promise<void> => {
    try {
      await logout()
      router.push('/login')
    } catch (error) {
      console.error('Failed to sign out:', error)
    }
  }

  // Show loading while checking auth or subscription
  if (loading || subscriptionState === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white dark:bg-gray-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-black dark:border-gray-600 dark:border-t-white"></div>
          <p className="text-gray-600 dark:text-gray-400">{loading ? 'Loading...' : 'Verifying subscription...'}</p>
        </div>
      </div>
    )
  }

  if (!user || !userProfile) {
    return null
  }

  // Free users: Show ONLY the modal with no content behind it
  if (subscriptionState === 'free') {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <UpgradeModal isOpen={true} onUpgrade={handleUpgrade} onSignOut={handleSignOut} />
      </div>
    )
  }

  // Paid users: Show full dashboard
  if (subscriptionState === 'paid') {
    return (
      <div className="flex min-h-screen flex-col">
        <DashboardNavbar />
        <main className="flex-1">{children}</main>
        <DashboardFooter />
      </div>
    )
  }

  // Should never reach here, but fallback to loading
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-gray-900">
      <div className="flex flex-col items-center space-y-4">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-black dark:border-gray-600 dark:border-t-white"></div>
        <p className="text-gray-600 dark:text-gray-400">Loading...</p>
      </div>
    </div>
  )
}

interface DashboardLayoutProps {
  children: React.ReactNode
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }): React.ReactElement => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={`min-h-screen ${dmSans.variable} ${inter.variable} antialiased`}>
        <AuthProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            <DashboardContent>{children}</DashboardContent>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

export default DashboardLayout
