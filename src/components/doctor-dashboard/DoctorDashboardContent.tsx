
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import AppointmentListCard from '@/components/doctor-dashboard/AppointmentListCard'
import CalendarView from '@/components/doctor-dashboard/CalendarView'
import ScheduleStats from '@/components/doctor-dashboard/ScheduleStats.tsx'
import { mockDoctorAppointmentsToday } from '@/data/appointment'
import { mockCurrentUserDoctor } from '@/data/doctor'

export default function DoctorDashboardContent() {
  const [selectedDate, setSelectedDate] = useState(new Date(2025, 10, 30)) // 2025-11-30
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list')

  const todayAppointments = mockDoctorAppointmentsToday
  const totalAppointments = todayAppointments.length
  const completedAppointments = 0
  const upcomingAppointments = totalAppointments

  const handleAppointmentClick = (appointmentId: string) => {
    if (typeof window !== 'undefined') {
      window.location.href = './doctor-appointment-detail.html'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, Dr. {mockCurrentUserDoctor.lastName}
          </h1>
<p className="text-muted-foreground">
             {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
           </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <ScheduleStats
            label="Today's Appointments"
            value={totalAppointments}
            icon="Calendar"
            color="primary"
          />
          <ScheduleStats
            label="Completed"
            value={completedAppointments}
            icon="CheckCircle"
            color="secondary"
          />
          <ScheduleStats
            label="Upcoming"
            value={upcomingAppointments}
            icon="Clock"
            color="accent"
          />
        </div>

        {/* Main Content */}
        <Card className="medical-card">
          <CardHeader className="border-b border-border">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle>Schedule Overview</CardTitle>
                <CardDescription>
                  View and manage your appointments for today
                </CardDescription>
              </div>
              <Tabs value={viewMode} onValueChange={(value: string) => setViewMode(value as 'list' | 'calendar')} className="w-auto">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="list" className="flex items-center gap-2">
                    <SafeIcon name="List" className="h-4 w-4" />
                    <span className="hidden sm:inline">List</span>
                  </TabsTrigger>
                  <TabsTrigger value="calendar" className="flex items-center gap-2">
                    <SafeIcon name="Calendar" className="h-4 w-4" />
                    <span className="hidden sm:inline">Calendar</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            {viewMode === 'list' ? (
              <div className="space-y-4">
                {todayAppointments.length > 0 ? (
                  todayAppointments.map((appointment) => (
                    <AppointmentListCard
                      key={appointment.id}
                      appointment={appointment}
                      onClick={() => handleAppointmentClick(appointment.id)}
                    />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-12">
                    <SafeIcon name="Calendar" className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground text-center">
                      No appointments scheduled for today
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <CalendarView
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                appointments={todayAppointments}
              />
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="medical-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <SafeIcon name="Settings" className="h-5 w-5 text-primary" />
                Schedule Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Manage your working hours and availability
              </p>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.location.href = './profile-settings-doctor.html'
                  }
                }}
              >
                Configure Hours
              </Button>
            </CardContent>
          </Card>

          <Card className="medical-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <SafeIcon name="Users" className="h-5 w-5 text-secondary" />
                Patient Records
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Access patient history and medical records
              </p>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.location.href = './patient-dashboard.html'
                  }
                }}
              >
                View Records
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
