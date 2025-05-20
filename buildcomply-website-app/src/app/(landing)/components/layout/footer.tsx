import Image from 'next/image';
import Link from 'next/link';

import { ArrowUpRight } from 'lucide-react';

import { Button } from '@/app/(landing)/components/ui/button';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const navigation = [
    { name: 'Platform', href: '/#features' },
    { name: 'Use Cases', href: '/use-cases' },
    { name: 'Technology', href: '/technology' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  const social = [
    { name: 'LinkedIn', href: '#' },
    { name: 'GitHub', href: '#' },
  ];

  const legal = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' }
  ];

  return (
    <footer className="flex flex-col items-center gap-14 pt-28 lg:pt-32">
      <div className="container space-y-3 text-center">
        <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
          Streamline your electrical permitting
        </h2>
        <p className="text-muted-foreground mx-auto max-w-xl leading-snug font-medium text-balance">
          BuildComply reduces verification time and costs while ensuring regulatory compliance for electrical plans.
        </p>
        <div>
          <Button size="lg" className="mt-4">
            Request Demo
          </Button>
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
        <p className="mt-1">Powered by AEC3PO ontology and advanced AI technology.</p>
      </div>
      <Image
        src="/footer.svg"
        alt="BuildComply"
        width={1570}
        height={375}
        className="mt-10 md:mt-14 lg:mt-20"
      />
    </footer>
  );
}