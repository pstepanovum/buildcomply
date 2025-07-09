//===========================================================
// FILE: (landing)/components/layout/footer.tsx
//===========================================================

import Image from 'next/image';
import Link from 'next/link';

import { ArrowUpRight } from 'lucide-react';

import { Button } from '@/app/(landing)/components/ui/button';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const navigation = [
    { name: 'Platform', href: '/#features' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  const social = [
    { name: 'LinkedIn', href: 'https://linkedin.com/company/buildcomply' },
  ];

  const legal = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' }
  ];

  return (
    <footer className="flex flex-col items-center gap-14 pt-28 lg:pt-32 pb-16 lg:pb-20">
      <div className="container space-y-3 text-center">
        <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
          Streamline your permit approvals
        </h2>
        <p className="text-muted-foreground mx-auto max-w-xl leading-snug font-medium text-balance">
          BuildComply reduces rejection rates and approval times while ensuring regulatory compliance for POC, electrical, and all permit types.
        </p>
        <div>
          <Link href="/signup">
            <Button size="lg" className="mt-4">
              Get Started
            </Button>
          </Link>
        </div>
      </div>

      <nav className="container flex flex-col items-center gap-4">
        <ul className="flex flex-wrap items-center justify-center gap-6">
          {navigation.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href as any}
                className="font-medium transition-opacity hover:opacity-75"
              >
                {item.name}
              </Link>
            </li>
          ))}
          {social.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href as any}
                className="flex items-center gap-0.5 font-medium transition-opacity hover:opacity-75"
              >
                {item.name} <ArrowUpRight className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap items-center justify-center gap-6">
          {legal.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href as any}
                className="text-muted-foreground text-sm transition-opacity hover:opacity-75"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="container text-center text-muted-foreground text-sm mt-6">
        <p>© {currentYear} BuildComply. All rights reserved.</p>
        <p className="mt-1">Powered by permit intelligence and AI-driven plan validation.</p>
      </div>
      

    </footer>
  );
}