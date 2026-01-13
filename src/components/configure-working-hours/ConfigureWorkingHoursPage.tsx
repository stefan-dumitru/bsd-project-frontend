
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.tsx'
import { Alert, AlertDescription } from '@/components/ui/alert.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import WeeklyScheduleEditor from './WeeklyScheduleEditor.tsx'
import HolidayManager from './HolidayManager.tsx'
import { mockWorkingHoursConfig, type WorkingHoursConfigModel } from '@/data/settings'

export default function ConfigureWorkingHoursPage() {
  const [config, setConfig] = useState<WorkingHoursConfigModel>(mockWorkingHoursConfig)
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const handleSaveChanges = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaveSuccess(true)
    setIsSaving(false)
    
    // Clear success message after 3 seconds
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleCancel = () => {
    setConfig(mockWorkingHoursConfig)
    setSaveSuccess(false)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <SafeIcon name="Clock" className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Configure Working Hours</h1>
        </div>
        <p className="text-muted-foreground">
          Set up your clinic's operating hours, breaks, and special closures
        </p>
      </div>

      {/* Success Alert */}
      {saveSuccess && (
        <Alert className="mb-6 border-secondary bg-secondary/10">
          <SafeIcon name="CheckCircle" className="h-4 w-4 text-secondary" />
          <AlertDescription className="text-secondary">
            Working hours configuration saved successfully!
          </AlertDescription>
        </Alert>
      )}

      {/* Main Content */}
      <Tabs defaultValue="schedule" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="schedule" className="flex items-center space-x-2">
            <SafeIcon name="Calendar" className="h-4 w-4" />
            <span>Weekly Schedule</span>
          </TabsTrigger>
          <TabsTrigger value="holidays" className="flex items-center space-x-2">
            <SafeIcon name="AlertCircle" className="h-4 w-4" />
            <span>Holidays & Closures</span>
          </TabsTrigger>
        </TabsList>

        {/* Weekly Schedule Tab */}
        <TabsContent value="schedule" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Schedule</CardTitle>
              <CardDescription>
                Configure your clinic's operating hours for each day of the week
              </CardDescription>
            </CardHeader>
            <CardContent>
              <WeeklyScheduleEditor 
                schedule={config.weeklySchedule}
                onScheduleChange={(newSchedule: any) => 
                  setConfig({ ...config, weeklySchedule: newSchedule })
                }
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Holidays Tab */}
        <TabsContent value="holidays" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Holidays & Special Closures</CardTitle>
              <CardDescription>
                Add dates when your clinic will be closed for holidays or special events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <HolidayManager 
                exceptions={config.exceptions}
                onExceptionsChange={(newExceptions: any) => 
                  setConfig({ ...config, exceptions: newExceptions })
                }
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4 mt-8">
        <Button 
          variant="outline" 
          onClick={handleCancel}
          disabled={isSaving}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSaveChanges}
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

      {/* Info Box */}
      <Card className="mt-8 bg-accent/5 border-accent/20">
        <CardContent className="pt-6">
          <div className="flex space-x-3">
            <SafeIcon name="Info" className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="font-medium text-foreground">Important Information</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Changes to working hours will affect appointment availability immediately</li>
                <li>Patients will not be able to book appointments outside these hours</li>
                <li>Breaks are automatically blocked from patient bookings</li>
                <li>Holiday dates will show as completely unavailable for appointments</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
