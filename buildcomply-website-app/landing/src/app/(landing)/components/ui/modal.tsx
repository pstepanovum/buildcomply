'use client'

import * as React from 'react'

import { X } from 'lucide-react'
import { createPortal } from 'react-dom'

import { cn } from '@/lib/utils'

// Main modal wrapper
interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  closeOnOverlayClick?: boolean
  closeOnEscape?: boolean
  className?: string
}

function Modal({
  isOpen,
  onClose,
  children,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  className,
}: ModalProps): React.ReactPortal | null {
  const [mounted, setMounted] = React.useState(false)

  // Mount check for SSR
  React.useEffect((): void => {
    setMounted(true)
  }, [])

  // Handle escape key
  React.useEffect((): (() => void) | undefined => {
    if (!closeOnEscape || !isOpen) return

    const handleEscape = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return (): void => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose, closeOnEscape])

  // Prevent body scroll when modal is open
  React.useEffect((): (() => void) | undefined => {
    if (!isOpen) return

    // Get current scroll position
    const scrollY = window.scrollY
    const body = document.body

    // Store original styles
    const originalStyles = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    }

    // Apply scroll lock styles
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.width = '100%'
    body.style.overflow = 'hidden'

    return (): void => {
      // Restore original styles
      body.style.position = originalStyles.position
      body.style.top = originalStyles.top
      body.style.width = originalStyles.width
      body.style.overflow = originalStyles.overflow

      // Restore scroll position
      if (scrollY > 0) {
        window.scrollTo(0, scrollY)
      }
    }
  }, [isOpen])

  // Handle overlay click
  const handleOverlayClick = (e: React.MouseEvent): void => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!mounted || !isOpen) return null

  const modal = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0',
        )}
        onClick={handleOverlayClick}
      />

      {/* Modal Content */}
      <div
        className={cn(
          'bg-background relative rounded-2xl border shadow-2xl transition-all duration-300 ease-out',
          'max-h-[90vh] w-full max-w-[90vw]',
          isOpen ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0',
          className,
        )}
        role="dialog"
        aria-modal="true">
        {children}
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}

// Modal header component
interface ModalHeaderProps {
  children: React.ReactNode
  onClose?: () => void
  showCloseButton?: boolean
  className?: string
}

function ModalHeader({ children, onClose, showCloseButton = true, className }: ModalHeaderProps): React.JSX.Element {
  return (
    <div className={cn('flex items-center justify-between border-b px-6 py-4', className)}>
      <div className="flex-1">{children}</div>
      {showCloseButton && onClose && (
        <button
          onClick={onClose}
          className="hover:bg-muted ml-4 rounded-lg p-1 transition-colors"
          aria-label="Close modal">
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

// Modal title component
interface ModalTitleProps {
  children: React.ReactNode
  className?: string
}

function ModalTitle({ children, className }: ModalTitleProps): React.JSX.Element {
  return <h2 className={cn('text-lg font-semibold', className)}>{children}</h2>
}

// Modal body component
interface ModalBodyProps {
  children: React.ReactNode
  className?: string
}

function ModalBody({ children, className }: ModalBodyProps): React.JSX.Element {
  return <div className={cn('p-6', className)}>{children}</div>
}

// Modal footer component
interface ModalFooterProps {
  children: React.ReactNode
  className?: string
}

function ModalFooter({ children, className }: ModalFooterProps): React.JSX.Element {
  return (
    <div className={cn('bg-muted/30 flex items-center justify-end gap-2 border-t px-6 py-4', className)}>
      {children}
    </div>
  )
}

export { Modal, ModalHeader, ModalTitle, ModalBody, ModalFooter }
