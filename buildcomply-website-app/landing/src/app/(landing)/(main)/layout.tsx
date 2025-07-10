//===========================================================
// FILE: (landing)/(main)/layout.tsx
//===========================================================

import type { FC } from 'react'

import { DM_Mono, Inter } from 'next/font/google'
import localFont from 'next/font/local'

import type { Metadata } from 'next'

import { Footer } from '@/app/(landing)/components/layout/footer'
import Navbar from '@/app/(landing)/components/layout/navbar'
import { ThemeProvider } from '@/app/(landing)/components/theme-provider'
import { AuthProvider } from '@/contexts/AuthContext'
import './globals.css'

const dmSans = localFont({
  src: [
    {
      path: '../../../../fonts/dm-sans/DMSans-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../../fonts/dm-sans/DMSans-Italic.ttf',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../../../../fonts/dm-sans/DMSans-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../../../fonts/dm-sans/DMSans-MediumItalic.ttf',
      weight: '500',
      style: 'italic',
    },
    {
      path: '../../../../fonts/dm-sans/DMSans-SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../../../fonts/dm-sans/DMSans-SemiBoldItalic.ttf',
      weight: '600',
      style: 'italic',
    },
    {
      path: '../../../../fonts/dm-sans/DMSans-BoldItalic.ttf',
      weight: '700',
      style: 'italic',
    },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
})

const dmMono = DM_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NODE_ENV === 'production' ? 'https://buildcomply.net' : 'http://localhost:3000'),
  title: {
    default: 'BuildComply - Permit Intelligence Platform',
    template: '%s | BuildComply',
  },
  description:
    'AI-powered permit validation for POC, electrical, and all permit types. Reduce rejection rates by 80-90% with intelligent pre-review and GIS integration.',
  keywords: [
    'permit intelligence',
    'POC permits',
    'WASD approval',
    'electrical permitting',
    'permit validation',
    'GIS integration',
    'AI compliance',
    'Miami-Dade permits',
    'construction technology',
    'permit automation',
  ],
  authors: [{ name: 'BuildComply Team' }],
  creator: 'BuildComply',
  publisher: 'BuildComply',
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: '48x48' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon.ico' },
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: [{ url: '/favicon/favicon.ico' }],
  },
  openGraph: {
    url: 'https://buildcomply.net/',
    type: 'website',
    locale: 'en', // Added to match provided og:locale tag
    title: 'BuildComply - Permit Intelligence Platform',
    description:
      'AI-powered permit validation for POC, electrical, and all permit types. Reduce rejection rates by 80-90% with intelligent pre-review and GIS integration.',
    siteName: 'BuildComply',
    images: [
      {
        url: 'https://opengraph.b-cdn.net/production/images/d1e20ff4-57aa-4f8c-be56-d342db45d98d.jpg?token=BWeQbj7h5J_CML8Lyna60WRL_thn4reIqBdnKq8Tmqs&height=630&width=1200&expires=33288110803',
        width: 1200,
        height: 630,
        alt: 'BuildComply - Permit Intelligence Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BuildComply - Permit Intelligence Platform',
    description:
      'AI-powered permit validation for POC, electrical, and all permit types. Reduce rejection rates by 80-90% with intelligent pre-review and GIS integration.',
    images: [
      'https://opengraph.b-cdn.net/production/images/d1e20ff4-57aa-4f8c-be56-d342db45d98d.jpg?token=BWeQbj7h5J_CML8Lyna60WRL_thn4reIqBdnKq8Tmqs&height=630&width=1200&expires=33288110803',
    ],
    creator: '@buildcomply',
  },
}

interface RootLayoutProps {
  children: React.ReactNode
}

const RootLayout: FC<RootLayoutProps> = ({ children }): React.ReactElement => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={`minimalist ${dmSans.variable} ${dmMono.variable} ${inter.variable} antialiased`}>
        <AuthProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-p-1">{children}</main>
              <Footer />
            </div>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

export default RootLayout
