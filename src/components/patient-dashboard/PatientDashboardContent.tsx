
'use client'

import { mockCurrentUserPatient, mockPatientDashboardSummary } from '@/data/user'
import { mockPatientAppointments, mockUpcomingAppointment } from '@/data/appointment'
import UpcomingAppointmentCard from './UpcomingAppointmentCard.tsx'
import AppointmentStatsSection from './AppointmentStatsSection'
import QuickActionsSection from './QuickActionsSection.tsx'
import RecentAppointmentsPreview from './RecentAppointmentsPreview.tsx'

export default function PatientDashboardContent() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">
            {mockPatientDashboardSummary.welcomeMessage}
          </h1>
          <p className="text-muted-foreground">
            Manage your appointments and health records in one place
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Upcoming Appointment & Stats */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Appointment */}
            <UpcomingAppointmentCard appointment={mockUpcomingAppointment} />

            {/* Stats Section */}
            <AppointmentStatsSection summary={mockPatientDashboardSummary} />
          </div>

          {/* Right Column - Quick Actions */}
          <div>
            <QuickActionsSection />
          </div>
        </div>

        {/* Recent Appointments Preview */}
        <RecentAppointmentsPreview appointments={mockPatientAppointments} />
      </div>
    </div>
  )
}
