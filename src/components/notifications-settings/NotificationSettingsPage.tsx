
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import NotificationPreferenceCard from '@/components/notifications-settings/NotificationPreferenceCard'
import { mockNotificationSettings } from '@/data/settings'
import type { NotificationSettingModel } from '@/data/settings'

export default function NotificationSettingsPage() {
  const [settings, setSettings] = useState<NotificationSettingModel[]>(mockNotificationSettings)
  const [isSaved, setIsSaved] = useState(false)

  const handleToggle = (index: number, key: 'forAppointments' | 'forPromotions' | 'forReminders') => {
    const newSettings = [...settings]
    newSettings[index] = {
      ...newSettings[index],
      [key]: !newSettings[index][key],
    }
    setSettings(newSettings)
    setIsSaved(false)
  }

  const handleSave = () => {
    // Simulate saving to backend
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3000)
  }

  const handleBack = () => {
    if (typeof window !== 'undefined') {
      // Determine which dashboard to return to based on user role
      // For now, default to patient dashboard
      window.history.back()
    }
  }

  return (
    <div className="min-h-[calc(100vh-128px)] bg-gradient-to-br from-background to-muted/30 py-8 px-4">
      <div className="container max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={handleBack}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Go back"
            >
              <SafeIcon name="ArrowLeft" className="h-5 w-5 text-foreground" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Notification Settings</h1>
              <p className="text-muted-foreground mt-1">
                Customize how you receive notifications about appointments and updates
              </p>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {isSaved && (
          <div className="mb-6 p-4 bg-secondary/10 border border-secondary/20 rounded-lg flex items-center gap-3 animate-fade-in">
            <SafeIcon name="CheckCircle" className="h-5 w-5 text-secondary" />
            <span className="text-sm font-medium text-secondary">
              Your notification preferences have been saved successfully.
            </span>
          </div>
        )}

        {/* Notification Settings Cards */}
        <div className="space-y-6">
          {settings.map((setting, index) => (
            <NotificationPreferenceCard
              key={setting.type}
              setting={setting}
              index={index}
              onToggle={handleToggle}
            />
          ))}
        </div>

        {/* Info Card */}
        <Card className="mt-8 border-accent/20 bg-accent/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <SafeIcon name="Info" className="h-5 w-5 text-accent" />
              How Notifications Work
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              <strong className="text-foreground">Appointment Notifications:</strong> Receive alerts when appointments are booked, rescheduled, or cancelled.
            </p>
            <p>
              <strong className="text-foreground">Reminder Notifications:</strong> Get timely reminders before your scheduled appointments.
            </p>
            <p>
              <strong className="text-foreground">Promotional Notifications:</strong> Receive updates about new services, special offers, and clinic announcements.
            </p>
            <p className="pt-2 border-t border-accent/20">
              You can change these settings at any time. At least one notification method is recommended to stay updated.
            </p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8 justify-end">
          <Button
            variant="outline"
            onClick={handleBack}
            className="flex items-center gap-2"
          >
            <SafeIcon name="X" className="h-4 w-4" />
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90"
          >
            <SafeIcon name="Save" className="h-4 w-4" />
            Save Preferences
          </Button>
        </div>
      </div>
    </div>
  )
}
