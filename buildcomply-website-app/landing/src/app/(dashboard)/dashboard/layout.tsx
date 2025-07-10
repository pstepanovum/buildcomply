//=======================================================
// FILE: (dashboard)/dashboard/layout.tsx
//=======================================================

'use client'

import { useEffect } from 'react'
import type { FC } from 'react'

import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import { useRouter } from 'next/navigation'

import DashboardNavbar from '@/app/(dashboard)/componenets/layout/dashboard-navbar'
import { DashboardFooter } from '@/app/(dashboard)/componenets/layout/footer'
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
  const { user, userProfile, loading } = useAuth()
  const router = useRouter()

  useEffect((): void => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="border-primary h-8 w-8 animate-spin rounded-full border-2 border-t-transparent"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user || !userProfile) {
    return null
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardNavbar />
      <main className="flex-1">{children}</main>
      <DashboardFooter />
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
          {' '}
          {/* Wrap with AuthProvider */}
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            <DashboardContent>{children}</DashboardContent>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

export default DashboardLayout
