import { DM_Mono, Inter } from 'next/font/google';
import localFont from 'next/font/local';

import type { Metadata } from 'next';

import { Footer } from '@/app/(landing)/components/layout/footer';
import Navbar from '@/app/(landing)/components/layout/navbar';

import { ThemeProvider } from '@/app/(landing)/components/theme-provider';
import './globals.css';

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
});

const dmMono = DM_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'BuildComply - AI-Powered Electrical Permit Verification',
    template: '%s | BuildComply',
  },
  description:
    'Automate electrical code compliance with our AI-powered platform. Analyze DWG files against NEC standards instantly with 95% accuracy.',
  keywords: [
    'electrical permitting',
    'NEC compliance',
    'AI code checking',
    'DWG analysis',
    'AEC3PO',
    'construction technology',
    'electrical engineering',
    'automated compliance',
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
    title: 'BuildComply - AI-Powered Electrical Permit Verification',
    description:
      'Automate electrical code compliance with our AI-powered platform. Analyze DWG files against NEC standards instantly with 95% accuracy.',
    siteName: 'BuildComply',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'BuildComply - AI-Powered Electrical Permit Verification',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BuildComply - AI-Powered Electrical Permit Verification',
    description:
      'Automate electrical code compliance with our AI-powered platform. Analyze DWG files against NEC standards instantly with 95% accuracy.',
    images: ['/og-image.jpg'],
    creator: '@buildcomply',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={`min-h-screen ${dmSans.variable} ${dmMono.variable} ${inter.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}