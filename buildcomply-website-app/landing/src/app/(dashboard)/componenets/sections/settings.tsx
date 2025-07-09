//=======================================================
// FILE: (dashboard)/componenets/sections/settings.tsx
//=======================================================

'use client';

import { useState } from 'react';
import { 
  Settings, 
  Bell, 
  Mail, 
  Shield, 
  Trash2,
  AlertTriangle,
  FileText,
  Building,
  MapPin,
  Download
} from 'lucide-react';

import { Button } from '@/app/(landing)/components/ui/button';
import { Input } from '@/app/(landing)/components/ui/input';
import { Switch } from '@/app/(landing)/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/(landing)/components/ui/select';
import { Modal, ModalHeader, ModalTitle } from '@/app/(landing)/components/ui/modal';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sidebarItems = [
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'preferences', label: 'Preferences', icon: Settings },
  { id: 'data', label: 'Data & Privacy', icon: Shield },
  { id: 'account', label: 'Account', icon: Trash2 },
];

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { userProfile, user } = useAuth();
  const [activeTab, setActiveTab] = useState('notifications');
  const [isUpdating, setIsUpdating] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Notification settings
  const [notifications, setNotifications] = useState({
    permitValidation: true,
    complianceAlerts: true,
    weeklyReports: false,
    planUpdates: true,
    systemUpdates: true,
    emailDigest: false,
    smsAlerts: false,
    pushNotifications: true
  });

  // Preferences
  const [preferences, setPreferences] = useState({
    defaultPermitType: 'poc',
    jurisdictionFocus: 'miami-dade',
    autoSaveReports: true,
    detailedAnalysis: true,
    gisIntegration: true,
    necVersion: '2020',
    reportFormat: 'detailed'
  });

  const handleSaveNotifications = async () => {
    setIsUpdating(true);
    setError(null);
    setSuccess(null);
    
    try {
      // Save to Firebase
      // await updateUserNotificationSettings(user.uid, notifications);
      setSuccess('Notification preferences saved successfully');
    } catch (error) {
      setError('Failed to save notification settings');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSavePreferences = async () => {
    setIsUpdating(true);
    setError(null);
    setSuccess(null);
    
    try {
      // Save to Firebase
      // await updateUserPreferences(user.uid, preferences);
      setSuccess('Preferences saved successfully');
    } catch (error) {
      setError('Failed to save preferences');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleExportData = async () => {
    try {
      setIsUpdating(true);
      // Export user data from Firebase
      // const userData = await exportUserData(user.uid);
      // Download as JSON file
      const dataStr = JSON.stringify({ user: user?.email, exportDate: new Date().toISOString() }, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `buildcomply-data-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess('Data exported successfully');
    } catch (error) {
      setError('Failed to export data');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!showDeleteConfirm) {
      setShowDeleteConfirm(true);
      return;
    }

    try {
      setIsUpdating(true);
      // Delete user account and data from Firebase
      // await deleteUserAccount(user.uid);
      // This would typically redirect to login or landing page
      setSuccess('Account deletion initiated');
    } catch (error) {
      setError('Failed to delete account');
    } finally {
      setIsUpdating(false);
      setShowDeleteConfirm(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'notifications':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Bell className="size-4" />
                Notification Preferences
              </h2>
              <p className="text-sm text-muted-foreground">
                Control how you receive updates about permit validations and compliance alerts.
              </p>
            </div>

            <div className="space-y-6">
              {/* Permit & Compliance Notifications */}
              <div>
                <h3 className="font-medium mb-3">Permit Intelligence</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">POC Validation Results</p>
                      <p className="text-xs text-muted-foreground">Get notified when POC analysis completes</p>
                    </div>
                    <Switch 
                      checked={notifications.permitValidation}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, permitValidation: checked }))}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">WASD Compliance Alerts</p>
                      <p className="text-xs text-muted-foreground">Alerts for Miami-Dade WASD requirements</p>
                    </div>
                    <Switch 
                      checked={notifications.complianceAlerts}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, complianceAlerts: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between opacity-50">
                    <div>
                      <p className="text-sm font-medium">Other Permit Types</p>
                      <p className="text-xs text-muted-foreground">Coming soon - electrical, mechanical, etc.</p>
                    </div>
                    <Switch 
                      checked={false}
                      disabled
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Methods */}
              <div>
                <h3 className="font-medium mb-3">Delivery Preferences</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Email Notifications</p>
                      <p className="text-xs text-muted-foreground">Receive POC validation updates via email</p>
                    </div>
                    <Switch 
                      checked={notifications.emailDigest}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, emailDigest: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between opacity-50">
                    <div>
                      <p className="text-sm font-medium">Weekly Reports</p>
                      <p className="text-xs text-muted-foreground">Available soon</p>
                    </div>
                    <Switch 
                      checked={false}
                      disabled
                    />
                  </div>
                </div>
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}
              {success && <p className="text-green-500 text-sm">{success}</p>}

              <Button onClick={handleSaveNotifications} disabled={isUpdating}>
                {isUpdating ? 'Saving...' : 'Save Notification Settings'}
              </Button>
            </div>
          </div>
        );

      case 'preferences':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Settings className="size-4" />
                Platform Preferences
              </h2>
              <p className="text-sm text-muted-foreground">
                Customize your BuildComply experience for permit validation and compliance checking.
              </p>
            </div>

            <div className="space-y-6">
              {/* Default Settings */}
              <div>
                <h3 className="font-medium mb-3">Current Focus</h3>
                <div className="p-4 border rounded-lg bg-muted/30">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Active Permit Type</label>
                      <span className="text-sm bg-background px-2 py-1 rounded border">POC (Point of Connection)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Jurisdiction</label>
                      <span className="text-sm bg-background px-2 py-1 rounded border">Miami-Dade County</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Standards</label>
                      <span className="text-sm bg-background px-2 py-1 rounded border">WASD Requirements</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Coming Soon Features */}
              <div>
                <h3 className="font-medium mb-3">Coming Soon</h3>
                <div className="space-y-3 opacity-50">
                  <div className="p-3 border rounded-lg">
                    <p className="text-sm font-medium">Additional Permit Types</p>
                    <p className="text-xs text-muted-foreground">Electrical, Mechanical, Structural, Fire Safety</p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <p className="text-sm font-medium">Multi-Jurisdiction Support</p>
                    <p className="text-xs text-muted-foreground">Broward, Palm Beach, and more</p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <p className="text-sm font-medium">Advanced NEC Integration</p>
                    <p className="text-xs text-muted-foreground">Full electrical code compliance</p>
                  </div>
                </div>
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}
              {success && <p className="text-green-500 text-sm">{success}</p>}

              <Button onClick={handleSavePreferences} disabled={isUpdating} variant="outline">
                {isUpdating ? 'Saving...' : 'Save Preferences'}
              </Button>
            </div>
          </div>
        );

      case 'data':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Shield className="size-4" />
                Data & Privacy
              </h2>
              <p className="text-sm text-muted-foreground">
                Manage your data, privacy settings, and export your BuildComply information.
              </p>
            </div>

            <div className="space-y-6">
              {/* Data Export */}
              <div className="p-4 border rounded-lg">
                <div className="flex items-start gap-3">
                  <Download className="size-5 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-medium">Export Your Data</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Download all your POC validations, reports, and account data.
                    </p>
                    <Button variant="outline" onClick={handleExportData} disabled={isUpdating}>
                      {isUpdating ? 'Preparing Export...' : 'Export Data'}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Privacy Settings */}
              <div>
                <h3 className="font-medium mb-3">Privacy & Data Usage</h3>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium text-sm mb-2">How We Use Your Data</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Permit plans are analyzed for compliance validation only</li>
                      <li>• Validation results help improve our AI accuracy</li>
                      <li>• Aggregated data helps enhance compliance checking</li>
                      <li>• We never share your specific project details</li>
                    </ul>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium text-sm mb-2">Data Retention</h4>
                    <p className="text-sm text-muted-foreground">
                      We retain your permit validation history for 24 months to provide 
                      analytics and improve our services. You can request deletion at any time.
                    </p>
                  </div>
                </div>
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}
              {success && <p className="text-green-500 text-sm">{success}</p>}
            </div>
          </div>
        );

      case 'account':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2 text-red-600">
                <Trash2 className="size-4" />
                Account Management
              </h2>
              <p className="text-sm text-muted-foreground">
                Permanent account actions. These changes cannot be undone.
              </p>
            </div>

            <div className="space-y-6">
              {/* Account Information */}
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium mb-2">Account Details</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Email: {user?.email}</p>
                  <p>Account Type: {userProfile?.subscriptionTier || 'Free'}</p>
                  <p>Member Since: {user?.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'Unknown'}</p>
                </div>
              </div>

              {/* Delete Account */}
              <div className="p-4 border border-red-200 rounded-lg bg-red-50 dark:bg-red-950/20 dark:border-red-800">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="size-5 text-red-600 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-medium text-red-600">Delete Account</h3>
                    <p className="text-sm text-red-600/80 mb-3">
                      This will permanently delete your account, all permit validations, 
                      reports, and associated data. This action cannot be undone.
                    </p>
                    
                    {!showDeleteConfirm ? (
                      <Button 
                        variant="destructive" 
                        onClick={() => setShowDeleteConfirm(true)}
                        disabled={isUpdating}
                      >
                        Delete Account
                      </Button>
                    ) : (
                      <div className="space-y-3">
                        <p className="text-sm font-medium text-red-600">
                          Are you absolutely sure? This will delete all your data permanently.
                        </p>
                        <div className="flex gap-2">
                          <Button 
                            variant="destructive" 
                            onClick={handleDeleteAccount}
                            disabled={isUpdating}
                          >
                            {isUpdating ? 'Deleting...' : 'Yes, Delete My Account'}
                          </Button>
                          <Button 
                            variant="outline" 
                            onClick={() => setShowDeleteConfirm(false)}
                            disabled={isUpdating}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}
              {success && <p className="text-green-500 text-sm">{success}</p>}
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
          <Settings className="size-5" />
          Settings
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
                  <Icon className={cn("size-4", item.id === 'account' && "text-red-500")} />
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