//=======================================================
// FILE: (dashboard)/components/modals/upgrade-modal.tsx
//=======================================================

'use client'

import { useEffect } from 'react'
import type { FC } from 'react'

import Image from 'next/image'

import { Button } from '@/app/(landing)/components/ui/button'

interface UpgradeModalProps {
  isOpen: boolean
  onUpgrade?: () => void
  onSignOut?: () => void
}

const UpgradeModal: FC<UpgradeModalProps> = ({ isOpen, onUpgrade, onSignOut }) => {
  const handleUpgrade = (): void => {
    if (onUpgrade) {
      onUpgrade()
    } else {
      window.location.href = '/upgrade'
    }
  }

  const handleSignOut = (): void => {
    if (onSignOut) {
      onSignOut()
    }
  }

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'

      return () => {
        document.body.style.overflow = 'unset'
        document.documentElement.style.overflow = 'unset'
      }
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white dark:bg-gray-900"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
      }}>
      {/* Main Modal Content */}
      <div className="flex flex-1 items-center justify-center">
        <div className="mx-4 max-w-md space-y-6 text-center">
          {/* Logo */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center">
            <Image src="/icon.svg" alt="BuildComply icon" width={48} height={48} className="dark:invert" />
          </div>

          {/* Title */}
          <div>
            <h3 className="mb-2 text-2xl font-bold text-gray-900 dark:text-gray-100">Upgrade Required</h3>
            <p className="text-gray-600 dark:text-gray-400">
              File upload and analysis is available for premium subscribers only.
            </p>
          </div>

          {/* Button */}
          <div>
            <Button
              onClick={handleUpgrade}
              className="w-full bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
              Upgrade Now
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="space-y-2 pb-8 text-center">
        <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Need help or have questions?</p>
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Contact us at{' '}
          <a href="mailto:support@buildcomply.com" className="text-gray-600 hover:underline dark:text-gray-300">
            support@buildcomply.com
          </a>
        </p>

        {/* Sign Out */}
        {onSignOut && (
          <p className="text-sm text-gray-400 dark:text-gray-500">
            <button onClick={handleSignOut} className="text-gray-600 hover:underline dark:text-gray-300">
              Sign out
            </button>
          </p>
        )}
      </div>
    </div>
  )
}

export default UpgradeModal
