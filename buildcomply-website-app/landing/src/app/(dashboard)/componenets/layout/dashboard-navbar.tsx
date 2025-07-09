//=======================================================
// FILE: (dashboard)/layout/dashboard-navbar.tsx
//=======================================================

'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { 
  User, 
  LogOut, 
  FileSearch, 
  Settings,
  ChevronDown,
  CreditCard,
  Clock,
  Building2
} from 'lucide-react';

import { ThemeToggle } from '@/app/(landing)/components/theme-toggle';
import { Button } from '@/app/(landing)/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import ProfileModal from '@/app/(dashboard)/componenets/sections/profile';
import SettingsModal from '@/app/(dashboard)/componenets/sections/settings';

const NAVIGATION_ITEMS = [
  { label: 'Analyze', href: '/dashboard/analyze', icon: FileSearch },
  { label: 'Projects', href: '/dashboard/projects', icon: Building2 },
  { label: 'History', href: '/dashboard/history', icon: Clock },
];

const DashboardNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, userProfile, logout } = useAuth();
  
  // Refs for dropdown positioning and click outside detection
  const userMenuRef = useRef<HTMLDivElement>(null);
  const userMenuButtonRef = useRef<HTMLButtonElement>(null);

  // Get user initials
  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = async () => {
    try {
      await logout();
      // Clear auth cookie
      document.cookie = 'auth-token=; path=/; max-age=0';
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current && 
        !userMenuRef.current.contains(event.target as Node) &&
        userMenuButtonRef.current &&
        !userMenuButtonRef.current.contains(event.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close dropdown on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const userMenuItems = [
    {
      label: 'Profile',
      icon: User,
      onClick: () => setIsProfileModalOpen(true)
    },
    {
      label: 'Subscription',
      icon: CreditCard,
      onClick: () => router.push('/upgrade')
    },
    {
      label: 'Settings',
      icon: Settings,
      onClick: () => setIsSettingsModalOpen(true)
    },
    {
      label: 'Logout',
      icon: LogOut,
      onClick: handleLogout,
      variant: 'destructive' as const
    }
  ];

  return (
    <header className="bg-background/70 absolute top-5 left-1/2 z-50 w-[min(90%,900px)] -translate-x-1/2 rounded-2xl border backdrop-blur-md lg:top-12">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/dashboard" className="flex shrink-0 items-center gap-2">
          <Image
            src="/logo.svg"
            alt="BuildComply"
            width={120}
            height={18}
            className="dark:invert"
          />
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                  isActive 
                    ? 'text-accent-foreground' 
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          
          {/* User Menu - Custom Dropdown */}
          <div className="relative">
            <Button 
              ref={userMenuButtonRef}
              variant="outline" 
              className="flex items-center gap-2 px-3 h-9 rounded-lg"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              aria-expanded={isUserMenuOpen}
              aria-haspopup="menu"
            >
              <div className="bg-primary text-primary-foreground flex items-center justify-center size-6 rounded-full text-xs font-semibold">
                {userProfile?.name ? getUserInitials(userProfile.name) : 'U'}
              </div>
              <span className="hidden sm:inline text-sm">
                {userProfile?.name || user?.email || 'User'}
              </span>
              <ChevronDown 
                className={cn(
                  "size-3 transition-transform duration-200",
                  isUserMenuOpen ? "rotate-180" : ""
                )} 
              />
            </Button>

            {/* Dropdown Menu */}
            <div
              ref={userMenuRef}
              className={cn(
                'absolute right-0 top-full mt-2 w-48 bg-background border rounded-lg shadow-lg transition-all duration-200 ease-in-out origin-top-right',
                isUserMenuOpen 
                  ? 'visible opacity-100 scale-100 translate-y-0' 
                  : 'invisible opacity-0 scale-95 -translate-y-2'
              )}
              role="menu"
            >
              <div className="p-1">
                {userMenuItems.map((item, index) => {
                  const Icon = item.icon;
                  const isLast = index === userMenuItems.length - 1;
                  
                  return (
                    <div key={item.label}>
                      {isLast && (
                        <div className="border-t my-1" />
                      )}
                      <button
                        role="menuitem"
                        onClick={() => {
                          item.onClick();
                          setIsUserMenuOpen(false);
                        }}
                        className={cn(
                          'w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors text-left',
                          item.variant === 'destructive'
                            ? 'text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950 dark:hover:text-red-400'
                            : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                        )}
                      >
                        <Icon className="size-4" />
                        {item.label}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <Button 
            variant="outline" 
            size="icon"
            className="md:hidden size-9 rounded-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="relative w-[18px] h-[18px]">
              <span
                className={`absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out ${isMenuOpen ? 'rotate-45 top-[8px]' : 'top-[4px]'}`}
              ></span>
              <span
                className={`absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out top-[8px] ${isMenuOpen ? 'opacity-0' : ''}`}
              ></span>
              <span
                className={`absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out ${isMenuOpen ? '-rotate-45 top-[8px]' : 'top-[12px]'}`}
              ></span>
            </div>
          </Button>
        </div>
      </div>

      {/* Mobile Menu Navigation */}
      <div
        className={cn(
          'bg-background fixed inset-x-0 top-[calc(100%+1rem)] flex flex-col rounded-2xl border p-6 transition-all duration-300 ease-in-out md:hidden',
          isMenuOpen
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-4 opacity-0',
        )}
      >
        <nav className="divide-border flex flex-1 flex-col divide-y">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 py-4 text-base font-medium transition-colors first:pt-0 last:pb-0',
                  isActive 
                    ? 'text-foreground' 
                    : 'text-muted-foreground hover:text-foreground'
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                <Icon className="size-5" />
                {item.label}
              </Link>
            );
          })}
          
          {/* Mobile User Menu Items */}
          <div className="pt-4 space-y-2">
            {userMenuItems.map((item) => {
              const Icon = item.icon;
              
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    item.onClick();
                    setIsMenuOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 py-3 text-base font-medium transition-colors text-left',
                    item.variant === 'destructive'
                      ? 'text-red-600'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Icon className="size-5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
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
    </header>
  );
};

export default DashboardNavbar;