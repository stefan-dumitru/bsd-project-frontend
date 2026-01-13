
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import { Label } from '@/components/ui/label.tsx'
import { Textarea } from '@/components/ui/textarea.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Separator } from '@/components/ui/separator.tsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { toast, Toaster } from 'sonner'
import { mockCurrentUserPatient } from '@/data/user'
import type { PatientModel } from '@/data/user'

export default function ProfileSettingsPatient() {
  const [formData, setFormData] = useState<PatientModel>(mockCurrentUserPatient)
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast.success('Profile updated successfully!', {
      description: 'Your changes have been saved.',
    })
    setIsLoading(false)
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!passwordData.currentPassword) {
      toast.error('Please enter your current password')
      return
    }
    if (!passwordData.newPassword) {
      toast.error('Please enter a new password')
      return
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match')
      return
    }
    if (passwordData.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters long')
      return
    }

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast.success('Password changed successfully!', {
      description: 'Your password has been updated.',
    })
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    })
    setIsLoading(false)
  }

  const handleNavigateToDashboard = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './patient-dashboard.html'
    }
  }

  const handleNavigateToHistory = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './appointment-history.html'
    }
  }

  const handleNavigateToNotifications = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './notifications-settings.html'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNavigateToDashboard}
              className="h-10 w-10"
            >
              <SafeIcon name="ArrowLeft" className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Profile Settings</h1>
              <p className="text-muted-foreground mt-1">
                Manage your personal information and account preferences
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-4">
                <nav className="space-y-2">
                  <button
                    onClick={() => {
                      const element = document.getElementById('personal-info')
                      element?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="w-full text-left px-4 py-2 rounded-md bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-colors"
                  >
                    Personal Info
                  </button>
                  <button
                    onClick={() => {
                      const element = document.getElementById('contact-details')
                      element?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="w-full text-left px-4 py-2 rounded-md text-foreground/70 hover:bg-muted transition-colors"
                  >
                    Contact Details
                  </button>
                  <button
                    onClick={() => {
                      const element = document.getElementById('password-section')
                      element?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="w-full text-left px-4 py-2 rounded-md text-foreground/70 hover:bg-muted transition-colors"
                  >
                    Change Password
                  </button>
                </nav>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <button
                    onClick={handleNavigateToHistory}
                    className="w-full flex items-center space-x-2 px-4 py-2 rounded-md text-foreground/70 hover:bg-muted transition-colors text-sm"
                  >
                    <SafeIcon name="History" className="h-4 w-4" />
                    <span>View Appointment History</span>
                  </button>
                  <button
                    onClick={handleNavigateToNotifications}
                    className="w-full flex items-center space-x-2 px-4 py-2 rounded-md text-foreground/70 hover:bg-muted transition-colors text-sm"
                  >
                    <SafeIcon name="Bell" className="h-4 w-4" />
                    <span>Notification Settings</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Personal Information Section */}
            <Card id="personal-info">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <SafeIcon name="User" className="h-5 w-5 text-primary" />
                  <span>Personal Information</span>
                </CardTitle>
                <CardDescription>
                  Update your basic personal details
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="Enter first name"
                        className="focus-ring"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Enter last name"
                        className="focus-ring"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      name="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      className="focus-ring"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Enter your full address"
                      rows={3}
                      className="focus-ring"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="medicalHistorySummary">Medical History Summary</Label>
                    <Textarea
                      id="medicalHistorySummary"
                      name="medicalHistorySummary"
                      value={formData.medicalHistorySummary}
                      onChange={handleInputChange}
                      placeholder="Brief summary of your medical history"
                      rows={3}
                      className="focus-ring"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto"
                  >
                    {isLoading ? (
                      <>
                        <SafeIcon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <SafeIcon name="Save" className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Details Section */}
            <Card id="contact-details">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <SafeIcon name="Mail" className="h-5 w-5 text-primary" />
                  <span>Contact Details</span>
                </CardTitle>
                <CardDescription>
                  Manage your email and phone number
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter email address"
                      className="focus-ring"
                    />
                    <p className="text-xs text-muted-foreground">
                      We'll use this email for appointment confirmations and notifications
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                      className="focus-ring"
                    />
                    <p className="text-xs text-muted-foreground">
                      Include country code (e.g., +1 for US)
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto"
                  >
                    {isLoading ? (
                      <>
                        <SafeIcon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <SafeIcon name="Save" className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Password Section */}
            <Card id="password-section">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <SafeIcon name="Lock" className="h-5 w-5 text-primary" />
                  <span>Change Password</span>
                </CardTitle>
                <CardDescription>
                  Update your password to keep your account secure
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleChangePassword} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input
                      id="currentPassword"
                      name="currentPassword"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                      className="focus-ring"
                    />
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input
                      id="newPassword"
                      name="newPassword"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                      className="focus-ring"
                    />
                    <p className="text-xs text-muted-foreground">
                      Must be at least 8 characters long
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Confirm new password"
                      className="focus-ring"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto"
                  >
                    {isLoading ? (
                      <>
                        <SafeIcon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      <>
                        <SafeIcon name="Lock" className="mr-2 h-4 w-4" />
                        Change Password
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Account Information Card */}
            <Card className="bg-muted/50 border-muted">
              <CardHeader>
                <CardTitle className="text-base flex items-center space-x-2">
                  <SafeIcon name="Info" className="h-5 w-5 text-primary" />
                  <span>Account Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Account ID:</span>
                  <span className="font-medium">{formData.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Account Type:</span>
                  <span className="font-medium">{formData.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Member Since:</span>
                  <span className="font-medium">November 2024</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
