//=======================================================
// FILE: (dashboard)/componenets/sections/profile.tsx
//=======================================================

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Lock, 
  CreditCard,
} from 'lucide-react';

import { Button } from '@/app/(landing)/components/ui/button';
import { Input } from '@/app/(landing)/components/ui/input';
import { Badge } from '@/app/(landing)/components/ui/badge';
import { Modal, ModalHeader, ModalTitle } from '@/app/(landing)/components/ui/modal'; // Your custom modal
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sidebarItems = [
  { id: 'account', label: 'Account', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'subscription', label: 'Subscription', icon: CreditCard },
];

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { userProfile, user } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('account');
  const [isUpdating, setIsUpdating] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Form states
  const [nameForm, setNameForm] = useState({
    name: userProfile?.name || ''
  });
  
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    setError(null);
    setSuccess(null);
    
    try {
      // Add your name update logic here
      // await updateUserProfile(nameForm.name);
      
      setSuccess('Name updated successfully');
    } catch (error) {
      setError('Failed to update name');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setError('New passwords do not match');
      return;
    }
    
    if (passwordForm.newPassword.length < 8) {
      setError('New password must be at least 8 characters long');
      return;
    }
    
    setIsUpdating(true);
    setError(null);
    setSuccess(null);
    
    try {
      // Add your password update logic here
      // await updateUserPassword(passwordForm.currentPassword, passwordForm.newPassword);
      
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setSuccess('Password updated successfully');
    } catch (error) {
      setError('Failed to update password');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUpgradeClick = () => {
    onClose(); // Close the modal first
    router.push('/upgrade'); // Navigate to upgrade page
  };

  const handleManageSubscription = () => {
    onClose(); // Close the modal first
    router.push('/upgrade'); // Navigate to upgrade page for management
  };

  const handleViewPlans = () => {
    onClose(); // Close the modal first
    router.push('/upgrade'); // Navigate to upgrade page to view plans
  };

  const isFreeTier = !userProfile?.subscriptionTier || userProfile?.subscriptionTier === 'free';

  const renderContent = () => {
    switch (activeTab) {
      case 'account':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Account Information</h2>
              <p className="text-sm text-muted-foreground">
                Update your account details here.
              </p>
            </div>
            <form onSubmit={handleUpdateName} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input
                  value={nameForm.name}
                  onChange={(e) => setNameForm({ name: e.target.value })}
                  placeholder="Enter your full name"
                  disabled={isUpdating}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input
                  value={user?.email || ''}
                  disabled
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">
                  Email cannot be changed
                </p>
              </div>

              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}

              {success && (
                <p className="text-green-500 text-sm">{success}</p>
              )}

              <Button type="submit" disabled={isUpdating}>
                {isUpdating ? 'Updating...' : 'Update Name'}
              </Button>
            </form>
          </div>
        );

      case 'security':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Lock className="size-4" />
                Change Password
              </h2>
              <p className="text-sm text-muted-foreground">
                Update your password to keep your account secure.
              </p>
            </div>
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Current Password</label>
                <Input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                  placeholder="Enter current password"
                  disabled={isUpdating}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">New Password</label>
                <Input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                  placeholder="Enter new password"
                  disabled={isUpdating}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Confirm New Password</label>
                <Input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  placeholder="Confirm new password"
                  disabled={isUpdating}
                />
                <p className="text-xs text-muted-foreground">
                  Must be at least 8 characters
                </p>
              </div>

              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}

              {success && (
                <p className="text-green-500 text-sm">{success}</p>
              )}

              <Button type="submit" disabled={isUpdating}>
                {isUpdating ? 'Updating...' : 'Update Password'}
              </Button>
            </form>
          </div>
        );

      case 'subscription':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Subscription</h2>
              <p className="text-sm text-muted-foreground">
                {isFreeTier ? 'Upgrade to unlock all features' : 'Manage your subscription'}
              </p>
            </div>
            <div className="space-y-6">
              {isFreeTier ? (
                <div className="space-y-4">
                  <div className="flex flex-col items-center justify-center p-8 border rounded-lg text-center">
                    <p className="text-muted-foreground mb-4">
                      You're currently on the free plan. Upgrade to access permit validation, 
                      compliance checking, and advanced features.
                    </p>
                    
                    <Button size="lg" onClick={handleUpgradeClick}>
                      Upgrade Now
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">
                          {userProfile?.subscriptionTier 
                            ? userProfile.subscriptionTier.charAt(0).toUpperCase() + userProfile.subscriptionTier.slice(1)
                            : 'Unknown'
                          } Plan
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          ACTIVE
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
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

                  <p className="text-xs text-muted-foreground">
                    Changes to your subscription will take effect at the next billing cycle.
                  </p>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      className="w-[900px] h-[600px] flex flex-col"
    >
      <ModalHeader onClose={onClose}>
        <ModalTitle className="flex items-center gap-2">
          <User className="size-5" />
          Profile Settings
        </ModalTitle>
      </ModalHeader>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-48 border-r bg-muted/30">
          <nav className="px-4 pt-6 pb-4 space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    'flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left',
                    isActive 
                      ? 'bg-background text-foreground shadow-sm dark:bg-gray-200 dark:text-gray-900' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-background/50 dark:hover:bg-gray-200/10'
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </div>
      </div>
    </Modal>
  );
}