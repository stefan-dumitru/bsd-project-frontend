
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import { Textarea } from '@/components/ui/textarea.tsx'
import { Label } from '@/components/ui/label.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.tsx'
import { Alert, AlertDescription } from '@/components/ui/alert.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { mockCurrentUserAdmin } from '@/data/user'
import { toast } from 'sonner'

export default function AdminProfileForm() {
  const [activeTab, setActiveTab] = useState('personal')
  const [isSaving, setIsSaving] = useState(false)
  const [showPasswordSuccess, setShowPasswordSuccess] = useState(false)

  // Personal Information State
  const [personalInfo, setPersonalInfo] = useState({
    firstName: mockCurrentUserAdmin.firstName,
    lastName: mockCurrentUserAdmin.lastName,
    email: mockCurrentUserAdmin.email,
    phone: mockCurrentUserAdmin.phone,
    bio: mockCurrentUserAdmin.bio,
  })

  // Password State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  // Preferences State
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    appointmentReminders: true,
    weeklyReports: true,
    twoFactorAuth: false,
  })

  const handlePersonalInfoChange = (field: string, value: string) => {
    setPersonalInfo(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordForm(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePreferenceChange = (field: string, value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSavePersonalInfo = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    toast.success('Profile information updated successfully')
  }

  const handleChangePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    if (passwordForm.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters long')
      return
    }

    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    })
    setShowPasswordSuccess(true)
    toast.success('Password changed successfully')
    
    setTimeout(() => setShowPasswordSuccess(false), 5000)
  }

  const handleSavePreferences = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    toast.success('Preferences updated successfully')
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.location.href = './admin-dashboard.html'
              }
            }}
          >
            <SafeIcon name="ArrowLeft" className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Profile Settings</h1>
            <p className="text-muted-foreground mt-1">Manage your account information and preferences</p>
          </div>
        </div>
      </div>

      {/* Profile Header Card */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <img
                src={mockCurrentUserAdmin.profileImageUrl}
                alt={`${mockCurrentUserAdmin.firstName} ${mockCurrentUserAdmin.lastName}`}
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-foreground">
                {mockCurrentUserAdmin.firstName} {mockCurrentUserAdmin.lastName}
              </h2>
              <p className="text-muted-foreground">{mockCurrentUserAdmin.specialty}</p>
              <p className="text-sm text-muted-foreground mt-1">{mockCurrentUserAdmin.email}</p>
            </div>
            <Button variant="outline" className="flex items-center space-x-2">
              <SafeIcon name="Camera" className="h-4 w-4" />
              <span>Change Photo</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        {/* Personal Information Tab */}
        <TabsContent value="personal" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your basic profile information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={personalInfo.firstName}
                    onChange={(e: { target: { value: string } }) => handlePersonalInfoChange('firstName', e.target.value)}
                    placeholder="First name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={personalInfo.lastName}
                    onChange={(e: { target: { value: string } }) => handlePersonalInfoChange('lastName', e.target.value)}
                    placeholder="Last name"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={personalInfo.email}
                  onChange={(e: { target: { value: string } }) => handlePersonalInfoChange('email', e.target.value)}
                  placeholder="Email address"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={personalInfo.phone}
                  onChange={(e: { target: { value: string } }) => handlePersonalInfoChange('phone', e.target.value)}
                  placeholder="Phone number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio / Professional Summary</Label>
                <Textarea
                  id="bio"
                  value={personalInfo.bio}
                  onChange={(e: { target: { value: string } }) => handlePersonalInfoChange('bio', e.target.value)}
                  placeholder="Tell us about yourself..."
                  rows={4}
                />
              </div>

              <div className="flex justify-end space-x-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setPersonalInfo({
                      firstName: mockCurrentUserAdmin.firstName,
                      lastName: mockCurrentUserAdmin.lastName,
                      email: mockCurrentUserAdmin.email,
                      phone: mockCurrentUserAdmin.phone,
                      bio: mockCurrentUserAdmin.bio,
                    })
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSavePersonalInfo}
                  disabled={isSaving}
                  className="flex items-center space-x-2"
                >
                  {isSaving ? (
                    <>
                      <SafeIcon name="Loader2" className="h-4 w-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <SafeIcon name="Save" className="h-4 w-4" />
                      <span>Save Changes</span>
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Password Tab */}
        <TabsContent value="password" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Update your password to keep your account secure</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {showPasswordSuccess && (
                <Alert className="bg-secondary/10 border-secondary/20">
                  <SafeIcon name="CheckCircle2" className="h-4 w-4 text-secondary" />
                  <AlertDescription className="text-secondary">
                    Your password has been changed successfully.
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e: { target: { value: string } }) => handlePasswordChange('currentPassword', e.target.value)}
                  placeholder="Enter your current password"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e: { target: { value: string } }) => handlePasswordChange('newPassword', e.target.value)}
                  placeholder="Enter your new password"
                />
                <p className="text-xs text-muted-foreground">
                  Password must be at least 8 characters long
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e: { target: { value: string } }) => handlePasswordChange('confirmPassword', e.target.value)}
                  placeholder="Confirm your new password"
                />
              </div>

              <div className="flex justify-end space-x-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setPasswordForm({
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: '',
                  })}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleChangePassword}
                  disabled={isSaving || !passwordForm.currentPassword || !passwordForm.newPassword}
                  className="flex items-center space-x-2"
                >
                  {isSaving ? (
                    <>
                      <SafeIcon name="Loader2" className="h-4 w-4 animate-spin" />
                      <span>Updating...</span>
                    </>
                  ) : (
                    <>
                      <SafeIcon name="Lock" className="h-4 w-4" />
                      <span>Change Password</span>
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Manage how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">Email Notifications</h3>
                    <p className="text-sm text-muted-foreground">Receive important updates via email</p>
                  </div>
                  <button
                    onClick={() => handlePreferenceChange('emailNotifications', !preferences.emailNotifications)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      preferences.emailNotifications ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        preferences.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">SMS Notifications</h3>
                    <p className="text-sm text-muted-foreground">Receive alerts via text message</p>
                  </div>
                  <button
                    onClick={() => handlePreferenceChange('smsNotifications', !preferences.smsNotifications)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      preferences.smsNotifications ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        preferences.smsNotifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">Appointment Reminders</h3>
                    <p className="text-sm text-muted-foreground">Get reminders before appointments</p>
                  </div>
                  <button
                    onClick={() => handlePreferenceChange('appointmentReminders', !preferences.appointmentReminders)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      preferences.appointmentReminders ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        preferences.appointmentReminders ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">Weekly Reports</h3>
                    <p className="text-sm text-muted-foreground">Receive weekly clinic statistics</p>
                  </div>
                  <button
                    onClick={() => handlePreferenceChange('weeklyReports', !preferences.weeklyReports)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      preferences.weeklyReports ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        preferences.weeklyReports ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
              <CardDescription>Manage your account security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">Two-Factor Authentication</h3>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                </div>
                <button
                  onClick={() => handlePreferenceChange('twoFactorAuth', !preferences.twoFactorAuth)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    preferences.twoFactorAuth ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      preferences.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-4 pt-4">
            <Button variant="outline">Cancel</Button>
            <Button
              onClick={handleSavePreferences}
              disabled={isSaving}
              className="flex items-center space-x-2"
            >
              {isSaving ? (
                <>
                  <SafeIcon name="Loader2" className="h-4 w-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <SafeIcon name="Save" className="h-4 w-4" />
                  <span>Save Preferences</span>
                </>
              )}
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      {/* Additional Links */}
      <div className="mt-8 pt-6 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="./notifications-settings.html"
            className="flex items-center space-x-2 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
          >
            <SafeIcon name="Bell" className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium text-foreground">Notification Settings</p>
              <p className="text-sm text-muted-foreground">Manage all notification preferences</p>
            </div>
          </a>
          <a
            href="./admin-dashboard.html"
            className="flex items-center space-x-2 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
          >
            <SafeIcon name="LayoutDashboard" className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium text-foreground">Back to Dashboard</p>
              <p className="text-sm text-muted-foreground">Return to admin dashboard</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}
