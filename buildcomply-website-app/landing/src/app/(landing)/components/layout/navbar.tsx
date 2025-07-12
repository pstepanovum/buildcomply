//===========================================================
// FILE: (landing)/components/layout/navbar.tsx
//===========================================================

'use client'

import { useState } from 'react'
import type { FC } from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

import { ChevronRight } from 'lucide-react'

import { ThemeToggle } from '@/app/(landing)/components/theme-toggle'
import { Button } from '@/app/(landing)/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/app/(landing)/components/ui/navigation-menu'
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'

const ITEMS = [
  { label: 'Home', href: '/' },
  {
    label: 'Features',
    href: '#features',
    dropdownItems: [
      {
        title: 'Permit Intelligence',
        href: '/#feature-permit-intelligence',
        description: 'AI-powered pre-review system that validates plans before submission',
      },
      {
        title: 'Multi-Plan Support',
        href: '/#multi-plan-support',
        description: 'Comprehensive validation for POC, electrical, and all permit types',
      },
      {
        title: 'Plan Validation',
        href: '/#plan-validation',
        description: 'Automated checklist compliance and GIS-integrated verification',
      },
    ],
  },
  { label: 'About Us', href: '/about' },
  /* { label: 'Pricing', href: '/pricing' }, */
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

const Navbar: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const router = useRouter()
  const { user, userProfile, loading } = useAuth()

  // Check if user is fully verified (has account AND is verified)
  const isVerifiedUser = user && userProfile && userProfile.isVerified

  const handleLoginClick = (): void => {
    // Only redirect to dashboard if user is fully verified
    if (isVerifiedUser) {
      router.push('/dashboard')
    } else {
      // Otherwise go to login page
      router.push('/login')
    }
  }

  const getButtonContent = (): React.ReactNode => {
    if (loading) {
      return (
        <div className="flex items-center justify-center">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
        </div>
      )
    }
    if (isVerifiedUser) return 'Dashboard'
    return 'Login'
  }

  return (
    <header className="bg-background/70 absolute top-5 left-1/2 z-50 w-[min(90%,700px)] -translate-x-1/2 rounded-full border backdrop-blur-md lg:top-12">
      <div className="flex items-center justify-between px-6 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image src="/logo.png" alt="BuildComply logo" width={120} height={30} className="dark:invert" />
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="max-lg:hidden">
          <NavigationMenuList>
            {ITEMS.map((link) =>
              link.dropdownItems ? (
                <NavigationMenuItem key={link.label} className="">
                  <NavigationMenuTrigger className="data-[state=open]:bg-accent/50 bg-transparent! px-1.5">
                    {link.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="w-[400px] space-y-2 p-4">
                      {link.dropdownItems.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="group hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground flex items-center gap-4 rounded-md p-3 leading-none no-underline outline-hidden transition-colors select-none">
                              <div className="space-y-1.5 transition-transform duration-300 group-hover:translate-x-1">
                                <div className="text-sm leading-none font-medium">{item.title}</div>
                                <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={link.label} className="">
                  <Link
                    href={link.href}
                    className={cn(
                      'relative bg-transparent px-1.5 text-sm font-medium',
                      pathname === link.href && 'text-muted-foreground',
                    )}>
                    {link.label}
                  </Link>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Auth Buttons */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="max-lg:hidden">
            <Button variant="outline" onClick={handleLoginClick} disabled={loading}>
              <span className="relative z-10">{getButtonContent()}</span>
            </Button>
          </div>

          {/* Hamburger Menu Button (Mobile Only) */}
          <button
            className="text-muted-foreground relative flex size-8 lg:hidden"
            onClick={(): void => setIsMenuOpen(!isMenuOpen)}>
            <span className="sr-only">Open main menu</span>
            <div className="absolute top-1/2 left-1/2 block w-[18px] -translate-x-1/2 -translate-y-1/2">
              <span
                aria-hidden="true"
                className={`absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out ${isMenuOpen ? 'rotate-45' : '-translate-y-1.5'}`}></span>
              <span
                aria-hidden="true"
                className={`absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span
                aria-hidden="true"
                className={`absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out ${isMenuOpen ? '-rotate-45' : 'translate-y-1.5'}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/*  Mobile Menu Navigation */}
      <div
        className={cn(
          'bg-background fixed inset-x-0 top-[calc(100%+1rem)] flex flex-col rounded-2xl border p-6 transition-all duration-300 ease-in-out lg:hidden',
          isMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-4 opacity-0',
        )}>
        <nav className="divide-border flex flex-1 flex-col divide-y">
          {ITEMS.map((link) =>
            link.dropdownItems ? (
              <div key={link.label} className="py-4 first:pt-0 last:pb-0">
                <button
                  onClick={(): void => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                  className="text-primary flex w-full items-center justify-between text-base font-medium">
                  {link.label}
                  <ChevronRight
                    className={cn(
                      'size-4 transition-transform duration-200',
                      openDropdown === link.label ? 'rotate-90' : '',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'overflow-hidden transition-all duration-300',
                    openDropdown === link.label ? 'mt-4 max-h-[1000px] opacity-100' : 'max-h-0 opacity-0',
                  )}>
                  <div className="bg-muted/50 space-y-3 rounded-lg p-4">
                    {link.dropdownItems.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="group hover:bg-accent block rounded-md p-2 transition-colors"
                        onClick={(): void => {
                          setIsMenuOpen(false)
                          setOpenDropdown(null)
                        }}>
                        <div className="transition-transform duration-200 group-hover:translate-x-1">
                          <div className="text-primary font-medium">{item.title}</div>

                          <p className="text-muted-foreground mt-1 text-sm">{item.description}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  'text-primary hover:text-primary/80 py-4 text-base font-medium transition-colors first:pt-0 last:pb-0',
                  pathname === link.href && 'text-muted-foreground',
                )}
                onClick={(): void => setIsMenuOpen(false)}>
                {link.label}
              </Link>
            ),
          )}

          {/* Mobile Auth Button */}
          <div className="pt-4">
            <Button
              variant="outline"
              className="w-full"
              onClick={(): void => {
                handleLoginClick()
                setIsMenuOpen(false)
              }}
              disabled={loading}>
              {getButtonContent()}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
