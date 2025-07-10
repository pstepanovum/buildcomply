//=======================================================
// FILE: (dashboard)/layout/dashboard-navbar.tsx
//=======================================================

'use client'

import { useState, useRef, useEffect } from 'react'
import type { FC } from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

import { User, LogOut, FileSearch, Settings, ChevronDown, CreditCard, Clock, Building2 } from 'lucide-react'

import ProfileModal from '@/app/(dashboard)/componenets/sections/profile'
import SettingsModal from '@/app/(dashboard)/componenets/sections/settings'
import { ThemeToggle } from '@/app/(landing)/components/theme-toggle'
import { Button } from '@/app/(landing)/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'

const NAVIGATION_ITEMS = [
  { label: 'Analyze', href: '/dashboard/analyze', icon: FileSearch },
  { label: 'Projects', href: '/dashboard/projects', icon: Building2 },
  { label: 'History', href: '/dashboard/history', icon: Clock },
]

const DashboardNavbar: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { user, userProfile, logout } = useAuth()

  // Refs for dropdown positioning and click outside detection
  const userMenuRef = useRef<HTMLDivElement>(null)
  const userMenuButtonRef = useRef<HTMLButtonElement>(null)

  // Get user initials
  const getUserInitials = (name: string): string => {
    return name
      .split(' ')
      .map((word) => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const handleLogout = async (): Promise<void> => {
    try {
      await logout()
      // Clear auth cookie
      document.cookie = 'auth-token=; path=/; max-age=0'
      router.push('/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  // Close dropdown when clicking outside
  useEffect((): (() => void) => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node) &&
        userMenuButtonRef.current &&
        !userMenuButtonRef.current.contains(event.target as Node)
      ) {
        setIsUserMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return (): void => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Close dropdown on escape key
  useEffect((): (() => void) => {
    const handleEscape = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsUserMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return (): void => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const userMenuItems = [
    {
      label: 'Profile',
      icon: User,
      onClick: (): void => setIsProfileModalOpen(true),
    },
    {
      label: 'Subscription',
      icon: CreditCard,
      onClick: (): void => router.push('/upgrade'),
    },
    {
      label: 'Settings',
      icon: Settings,
      onClick: (): void => setIsSettingsModalOpen(true),
    },
    {
      label: 'Logout',
      icon: LogOut,
      onClick: handleLogout,
      variant: 'destructive' as const,
    },
  ]

  return (
    <header className="bg-background/70 absolute top-5 left-1/2 z-50 w-[min(90%,900px)] -translate-x-1/2 rounded-2xl border backdrop-blur-md lg:top-12">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/dashboard" className="flex shrink-0 items-center gap-2">
          <Image src="/logo.png" alt="BuildComply" width={120} height={18} className="dark:invert" />
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-accent-foreground' : 'text-muted-foreground hover:text-foreground',
                )}>
                <Icon className="size-4" />
                {item.label}
              </Link>
            )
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
              className="flex h-9 items-center gap-2 rounded-lg px-3"
              onClick={(): void => setIsUserMenuOpen(!isUserMenuOpen)}
              aria-expanded={isUserMenuOpen}
              aria-haspopup="menu">
              <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-full text-xs font-semibold">
                {userProfile?.name ? getUserInitials(userProfile.name) : 'U'}
              </div>
              <span className="hidden text-sm sm:inline">{userProfile?.name || user?.email || 'User'}</span>
              <ChevronDown
                className={cn('size-3 transition-transform duration-200', isUserMenuOpen ? 'rotate-180' : '')}
              />
            </Button>

            {/* Dropdown Menu */}
            <div
              ref={userMenuRef}
              className={cn(
                'bg-background absolute top-full right-0 mt-2 w-48 origin-top-right rounded-lg border shadow-lg transition-all duration-200 ease-in-out',
                isUserMenuOpen
                  ? 'visible translate-y-0 scale-100 opacity-100'
                  : 'invisible -translate-y-2 scale-95 opacity-0',
              )}
              role="menu">
              <div className="p-1">
                {userMenuItems.map((item, index) => {
                  const Icon = item.icon
                  const isLast = index === userMenuItems.length - 1

                  return (
                    <div key={item.label}>
                      {isLast && <div className="my-1 border-t" />}
                      <button
                        role="menuitem"
                        onClick={(): void => {
                          item.onClick()
                          setIsUserMenuOpen(false)
                        }}
                        className={cn(
                          'flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors',
                          item.variant === 'destructive'
                            ? 'text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950 dark:hover:text-red-400'
                            : 'text-foreground hover:bg-accent hover:text-accent-foreground',
                        )}>
                        <Icon className="size-4" />
                        {item.label}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="outline"
            size="icon"
            className="size-9 rounded-lg md:hidden"
            onClick={(): void => setIsMenuOpen(!isMenuOpen)}>
            <div className="relative h-[18px] w-[18px]">
              <span
                className={`absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out ${isMenuOpen ? 'top-[8px] rotate-45' : 'top-[4px]'}`}></span>
              <span
                className={`absolute top-[8px] block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span
                className={`absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out ${isMenuOpen ? 'top-[8px] -rotate-45' : 'top-[12px]'}`}></span>
            </div>
          </Button>
        </div>
      </div>

      {/* Mobile Menu Navigation */}
      <div
        className={cn(
          'bg-background fixed inset-x-0 top-[calc(100%+1rem)] flex flex-col rounded-2xl border p-6 transition-all duration-300 ease-in-out md:hidden',
          isMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-4 opacity-0',
        )}>
        <nav className="divide-border flex flex-1 flex-col divide-y">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 py-4 text-base font-medium transition-colors first:pt-0 last:pb-0',
                  isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
                onClick={(): void => setIsMenuOpen(false)}>
                <Icon className="size-5" />
                {item.label}
              </Link>
            )
          })}

          {/* Mobile User Menu Items */}
          <div className="space-y-2 pt-4">
            {userMenuItems.map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.label}
                  onClick={(): void => {
                    item.onClick()
                    setIsMenuOpen(false)
                  }}
                  className={cn(
                    'flex w-full items-center gap-3 py-3 text-left text-base font-medium transition-colors',
                    item.variant === 'destructive' ? 'text-red-600' : 'text-muted-foreground hover:text-foreground',
                  )}>
                  <Icon className="size-5" />
                  {item.label}
                </button>
              )
            })}
          </div>
        </nav>
      </div>

      {/* Profile Modal */}
      <ProfileModal isOpen={isProfileModalOpen} onClose={(): void => setIsProfileModalOpen(false)} />

      {/* Settings Modal */}
      <SettingsModal isOpen={isSettingsModalOpen} onClose={(): void => setIsSettingsModalOpen(false)} />
    </header>
  )
}

export default DashboardNavbar
