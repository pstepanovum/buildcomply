//=======================================================
// FILE: (dashboard)/componenets/sections/profile.tsx
//=======================================================

'use client'

import { useState } from 'react'
import type { FC } from 'react'

import { useRouter } from 'next/navigation'

import { User, Lock, CreditCard } from 'lucide-react'

import { Badge } from '@/app/(landing)/components/ui/badge'
import { Button } from '@/app/(landing)/components/ui/button'
import { Input } from '@/app/(landing)/components/ui/input'
import { Modal, ModalHeader, ModalTitle } from '@/app/(landing)/components/ui/modal' // Your custom modal
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'

interface ProfileModalProps {
  isOpen: boolean
  onClose: () => void
}

const sidebarItems = [
  { id: 'account', label: 'Account', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'subscription', label: 'Subscription', icon: CreditCard },
]

const ProfileModal: FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { userProfile, user } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('account')
  const [isUpdating, setIsUpdating] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Form states
  const [nameForm, setNameForm] = useState({
    name: userProfile?.name || '',
  })

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const handleUpdateName = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    setIsUpdating(true)
    setError(null)
    setSuccess(null)

    try {
      // Add your name update logic here
      // await updateUserProfile(nameForm.name);

      setSuccess('Name updated successfully')
    } catch (err) {
      console.error('Failed to update name:', err)
      setError('Failed to update name')
    } finally {
      setIsUpdating(false)
    }
  }

  const handleUpdatePassword = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setError('New passwords do not match')
      return
    }

    if (passwordForm.newPassword.length < 8) {
      setError('New password must be at least 8 characters long')
      return
    }

    setIsUpdating(true)
    setError(null)
    setSuccess(null)

    try {
      // Add your password update logic here
      // await updateUserPassword(passwordForm.currentPassword, passwordForm.newPassword);

      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
      setSuccess('Password updated successfully')
    } catch (err) {
      console.error('Failed to update password:', err)
      setError('Failed to update password')
    } finally {
      setIsUpdating(false)
    }
  }

  const handleUpgradeClick = (): void => {
    onClose() // Close the modal first
    router.push('/upgrade') // Navigate to upgrade page
  }

  const handleManageSubscription = (): void => {
    onClose() // Close the modal first
    router.push('/upgrade') // Navigate to upgrade page for management
  }

  const handleViewPlans = (): void => {
    onClose() // Close the modal first
    router.push('/upgrade') // Navigate to upgrade page to view plans
  }

  const isFreeTier = !userProfile?.subscriptionTier || userProfile?.subscriptionTier === 'free'

  const renderContent = (): React.JSX.Element | null => {
    switch (activeTab) {
      case 'account':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Account Information</h2>
              <p className="text-muted-foreground text-sm">Update your account details here.</p>
            </div>
            <form onSubmit={handleUpdateName} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name-input" className="text-sm font-medium">
                  Full Name
                </label>
                <Input
                  id="name-input"
                  value={nameForm.name}
                  onChange={(e): void => setNameForm({ name: e.target.value })}
                  placeholder="Enter your full name"
                  disabled={isUpdating}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email-input" className="text-sm font-medium">
                  Email Address
                </label>
                <Input id="email-input" value={user?.email || ''} disabled className="bg-muted" />
                <p className="text-muted-foreground text-xs">Email cannot be changed</p>
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              {success && <p className="text-sm text-green-500">{success}</p>}

              <Button type="submit" disabled={isUpdating}>
                {isUpdating ? 'Updating...' : 'Update Name'}
              </Button>
            </form>
          </div>
        )

      case 'security':
        return (
          <div>
            <div className="mb-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Lock className="size-4" />
                Change Password
              </h2>
              <p className="text-muted-foreground text-sm">Update your password to keep your account secure.</p>
            </div>
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="current-password" className="text-sm font-medium">
                  Current Password
                </label>
                <Input
                  id="current-password"
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e): void => setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))}
                  placeholder="Enter current password"
                  disabled={isUpdating}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="new-password" className="text-sm font-medium">
                  New Password
                </label>
                <Input
                  id="new-password"
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e): void => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
                  placeholder="Enter new password"
                  disabled={isUpdating}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="confirm-password" className="text-sm font-medium">
                  Confirm New Password
                </label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e): void => setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                  placeholder="Confirm new password"
                  disabled={isUpdating}
                />
                <p className="text-muted-foreground text-xs">Must be at least 8 characters</p>
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              {success && <p className="text-sm text-green-500">{success}</p>}

              <Button type="submit" disabled={isUpdating}>
                {isUpdating ? 'Updating...' : 'Update Password'}
              </Button>
            </form>
          </div>
        )

      case 'subscription':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Subscription</h2>
              <p className="text-muted-foreground text-sm">
                {isFreeTier ? 'Upgrade to unlock all features' : 'Manage your subscription'}
              </p>
            </div>
            <div className="space-y-6">
              {isFreeTier ? (
                <div className="space-y-4">
                  <div className="flex flex-col items-center justify-center rounded-lg border p-8 text-center">
                    <p className="text-muted-foreground mb-4">
                      You're currently on the free plan. Upgrade to access permit validation, compliance checking, and
                      advanced features.
                    </p>

                    <Button size="lg" onClick={handleUpgradeClick}>
                      Upgrade Now
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">
                          {userProfile?.subscriptionTier
                            ? userProfile.subscriptionTier.charAt(0).toUpperCase() +
                              userProfile.subscriptionTier.slice(1)
                            : 'Unknown'}{' '}
                          Plan
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          ACTIVE
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm">
                        {userProfile?.subscriptionTier === 'starter' && '$199/month'}
                        {userProfile?.subscriptionTier === 'professional' && '$399/month'}
                        {userProfile?.subscriptionTier === 'enterprise' && 'Custom pricing'}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="default" onClick={handleManageSubscription}>
                      Manage Subscription
                    </Button>
                    <Button variant="outline" onClick={handleViewPlans}>
                      View Plans
                    </Button>
                  </div>

                  <p className="text-muted-foreground text-xs">
                    Changes to your subscription will take effect at the next billing cycle.
                  </p>
                </div>
              )}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="flex h-[600px] w-[900px] flex-col">
      <ModalHeader onClose={onClose}>
        <ModalTitle className="flex items-center gap-2">
          <User className="size-5" />
          Profile Settings
        </ModalTitle>
      </ModalHeader>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="bg-muted/30 w-48 border-r">
          <nav className="space-y-2 px-4 pt-6 pb-4">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id

              return (
                <button
                  key={item.id}
                  onClick={(): void => setActiveTab(item.id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-background text-foreground shadow-sm dark:bg-gray-200 dark:text-gray-900'
                      : 'text-muted-foreground hover:text-foreground hover:bg-background/50 dark:hover:bg-gray-200/10',
                  )}>
                  <Icon className="size-4" />
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">{renderContent()}</div>
      </div>
    </Modal>
  )
}

export default ProfileModal
