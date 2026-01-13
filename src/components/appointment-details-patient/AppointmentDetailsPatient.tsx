
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import AppointmentHeader from './AppointmentHeader.tsx'
import AppointmentInfoCard from './AppointmentInfoCard.tsx'
import PatientInfoCard from './PatientInfoCard.tsx'
import ConsultationHistoryCard from './ConsultationHistoryCard.tsx'
import ActionButtons from './ActionButtons'
import { mockDetailedAppointment } from '@/data/appointment'
import { mockCurrentUserPatient } from '@/data/user'

export default function AppointmentDetailsPatient() {
  const [isLoading, setIsLoading] = useState(false)

  const handleReschedule = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './select-time-slot.html'
    }
  }

  const handleCancel = () => {
    if (typeof window !== 'undefined') {
      // In a real app, this would show a confirmation dialog
      window.location.href = './appointment-history.html'
    }
  }

  const handleBack = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './patient-dashboard.html'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors mb-4"
      >
        <SafeIcon name="ArrowLeft" className="h-5 w-5" />
        <span className="text-sm font-medium">Back to Dashboard</span>
      </button>

      {/* Appointment Header */}
      <AppointmentHeader appointment={mockDetailedAppointment} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Appointment & Patient Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Appointment Details */}
          <AppointmentInfoCard appointment={mockDetailedAppointment} />

          {/* Patient Information */}
          <PatientInfoCard patient={mockCurrentUserPatient} />

          {/* Consultation History */}
          <ConsultationHistoryCard appointmentId={mockDetailedAppointment.id} />
        </div>

        {/* Right Column - Quick Actions */}
        <div className="lg:col-span-1">
          <ActionButtons
            onReschedule={handleReschedule}
            onCancel={handleCancel}
            appointmentStatus={mockDetailedAppointment.status}
          />
        </div>
      </div>
    </div>
  )
}
