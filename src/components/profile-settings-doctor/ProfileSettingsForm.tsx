
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import { Textarea } from '@/components/ui/textarea.tsx'
import { Label } from '@/components/ui/label.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Separator } from '@/components/ui/separator.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { mockCurrentUserDoctor } from '@/data/doctor'
import type { StaffModel } from '@/data/user'

interface FormData extends StaffModel {
  currentPassword?: string
  newPassword?: string
  confirmPassword?: string
}

export default function ProfileSettingsForm() {
  const [formData, setFormData] = useState<FormData>({
    ...mockCurrentUserDoctor,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    // Validate email
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Validate phone
    if (!formData.phone || formData.phone.trim().length < 10) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    // Validate specialty
    if (!formData.specialty || formData.specialty.trim().length === 0) {
      newErrors.specialty = 'Specialty is required'
    }

    // Validate password change if any password field is filled
    if (formData.newPassword || formData.confirmPassword || formData.currentPassword) {
      if (!formData.currentPassword) {
        newErrors.currentPassword = 'Current password is required to change password'
      }
      if (!formData.newPassword) {
        newErrors.newPassword = 'New password is required'
      }
      if (formData.newPassword !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
      }
      if (formData.newPassword && formData.newPassword.length < 8) {
        newErrors.newPassword = 'Password must be at least 8 characters'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setSaveSuccess(true)
    setIsSaving(false)

    // Reset success message after 3 seconds
    setTimeout(() => {
      setSaveSuccess(false)
    }, 3000)

    // Clear password fields after successful save
    setFormData((prev) => ({
      ...prev,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    }))
  }

  const handleCancel = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './doctor-dashboard.html'
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCancel}
            className="h-8 w-8"
          >
            <SafeIcon name="ArrowLeft" className="h-4 w-4" />
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Profile Settings</h1>
        </div>
        <p className="text-muted-foreground">
          Manage your personal information and account preferences
        </p>
      </div>

      {/* Success Message */}
      {saveSuccess && (
        <div className="flex items-center space-x-3 p-4 rounded-lg bg-secondary/10 border border-secondary/20">
          <SafeIcon name="CheckCircle" className="h-5 w-5 text-secondary" />
          <p className="text-sm font-medium text-secondary">
            Your profile has been updated successfully
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information Section */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>
              Update your basic personal details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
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
              {errors.email && (
                <p className="text-sm text-destructive flex items-center space-x-1">
                  <SafeIcon name="AlertCircle" className="h-4 w-4" />
                  <span>{errors.email}</span>
                </p>
              )}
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
              {errors.phone && (
                <p className="text-sm text-destructive flex items-center space-x-1">
                  <SafeIcon name="AlertCircle" className="h-4 w-4" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Professional Information Section */}
        <Card>
          <CardHeader>
            <CardTitle>Professional Information</CardTitle>
            <CardDescription>
              Update your professional credentials and details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="specialty">Specialty</Label>
              <Input
                id="specialty"
                name="specialty"
                value={formData.specialty}
                onChange={handleInputChange}
                placeholder="e.g., Dentist, Dermatologist"
                className="focus-ring"
              />
              {errors.specialty && (
                <p className="text-sm text-destructive flex items-center space-x-1">
                  <SafeIcon name="AlertCircle" className="h-4 w-4" />
                  <span>{errors.specialty}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Professional Bio</Label>
              <Textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Write a brief professional biography"
                rows={4}
                className="focus-ring resize-none"
              />
              <p className="text-xs text-muted-foreground">
                {formData.bio.length}/500 characters
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="officeLocation">Office Location</Label>
              <Input
                id="officeLocation"
                name="officeLocation"
                value={formData.officeLocation}
                onChange={handleInputChange}
                placeholder="e.g., Dental Office 1A"
                className="focus-ring"
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Section */}
        <Card>
          <CardHeader>
            <CardTitle>Security & Password</CardTitle>
            <CardDescription>
              Change your password to keep your account secure
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                name="currentPassword"
                type="password"
                value={formData.currentPassword}
                onChange={handleInputChange}
                placeholder="Enter current password"
                className="focus-ring"
              />
              {errors.currentPassword && (
                <p className="text-sm text-destructive flex items-center space-x-1">
                  <SafeIcon name="AlertCircle" className="h-4 w-4" />
                  <span>{errors.currentPassword}</span>
                </p>
              )}
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                name="newPassword"
                type="password"
                value={formData.newPassword}
                onChange={handleInputChange}
                placeholder="Enter new password (min. 8 characters)"
                className="focus-ring"
              />
              {errors.newPassword && (
                <p className="text-sm text-destructive flex items-center space-x-1">
                  <SafeIcon name="AlertCircle" className="h-4 w-4" />
                  <span>{errors.newPassword}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm new password"
                className="focus-ring"
              />
              {errors.confirmPassword && (
                <p className="text-sm text-destructive flex items-center space-x-1">
                  <SafeIcon name="AlertCircle" className="h-4 w-4" />
                  <span>{errors.confirmPassword}</span>
                </p>
              )}
            </div>

            <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
              <p className="text-xs text-accent font-medium">
                💡 Tip: Use a strong password with a mix of uppercase, lowercase, numbers, and symbols
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Additional Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Settings</CardTitle>
            <CardDescription>
              Manage your notification and account preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">Notification Preferences</p>
                <p className="text-xs text-muted-foreground">
                  Manage email and SMS notifications
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.location.href = './notifications-settings.html'
                  }
                }}
              >
                <SafeIcon name="Settings" className="h-4 w-4 mr-2" />
                Configure
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-4 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="px-6"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSaving}
            className="px-6"
          >
            {isSaving ? (
              <>
                <SafeIcon name="Loader2" className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <SafeIcon name="Save" className="h-4 w-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
