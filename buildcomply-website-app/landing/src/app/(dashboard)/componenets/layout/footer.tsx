//=======================================================
// FILE: (dashboard)/layout/footer.tsx
//=======================================================

'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ArrowUpRight } from 'lucide-react';

import ProfileModal from '@/app/(dashboard)/componenets/sections/profile';
import SettingsModal from '@/app/(dashboard)/componenets/sections/settings';

export function DashboardFooter() {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const router = useRouter();
  const currentYear = new Date().getFullYear();
  
  const navigation = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'History', href: '/dashboard/history' },
    { 
      name: 'Settings', 
      href: '#',
      onClick: () => setIsSettingsModalOpen(true)
    },
    { name: 'Help', href: '/dashboard/help' },
  ];

  const support = [
    { name: 'Documentation', href: '/docs' },
    { name: 'Contact Support', href: '/support' },
    { name: 'Status', href: '/status' },
  ];

  const legal = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' }
  ];

  const handleNavClick = (item: typeof navigation[0]) => {
    if (item.onClick) {
      item.onClick();
    } else {
      router.push(item.href);
    }
  };

  return (
    <footer className="mt-auto">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Icon and Description */}
          <div className="md:col-span-2">
            <Link href="/dashboard" className="flex items-center gap-2 mb-4">
              <Image
                src="/icon.svg"
                alt="BuildComply"
                width={32}
                height={32}
                className="dark:invert"
              />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              AI-powered electrical permit verification platform. Ensuring NEC compliance 
              with advanced analysis and detailed reporting.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  {item.onClick ? (
                    <button
                      onClick={() => handleNavClick(item)}
                      className="text-muted-foreground text-sm transition-colors hover:text-foreground cursor-pointer"
                    >
                      {item.name}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-muted-foreground text-sm transition-colors hover:text-foreground"
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {support.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground text-sm transition-colors hover:text-foreground flex items-center gap-1"
                  >
                    {item.name}
                    {item.name === 'Contact Support' && <ArrowUpRight className="size-3" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-muted-foreground text-sm">
            <p>© {currentYear} BuildComply. All rights reserved.</p>
          </div>
          
          <div className="flex items-center gap-6">
            {legal.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-muted-foreground text-sm transition-colors hover:text-foreground"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      <ProfileModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
      />

      {/* Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsModalOpen} 
        onClose={() => setIsSettingsModalOpen(false)} 
      />
    </footer>
  );
}