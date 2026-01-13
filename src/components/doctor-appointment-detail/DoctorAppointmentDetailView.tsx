
import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Separator } from '@/components/ui/separator.tsx'
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { mockDoctorDetailedAppointmentView } from '@/data/appointment'
import PatientInfoCard from './PatientInfoCard.tsx'
import ConsultationHistorySection from './ConsultationHistorySection'
import InternalNotesSection from './InternalNotesSection.tsx'
import AppointmentDetailsCard from './AppointmentDetailsCard'

export default function DoctorAppointmentDetailView() {
  const appointment = mockDoctorDetailedAppointmentView
  const [internalNotes, setInternalNotes] = useState(appointment.internalNotes)
  const [isSaving, setIsSaving] = useState(false)

  const handleSaveNotes = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    setIsSaving(false)
  }

  const handleNavigateToPatientDashboard = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './patient-dashboard.html'
    }
  }

  const handleNavigateToDoctorDashboard = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './doctor-dashboard.html'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Appointment Details</h1>
            <p className="text-muted-foreground mt-2">
              {appointment.date} at {appointment.timeStart}
            </p>
          </div>
          <Badge className="h-fit" variant="outline">
            {appointment.status}
          </Badge>
        </div>
        <Separator className="my-4" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Column - Patient & Appointment Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Information Card */}
          <PatientInfoCard 
            patient={appointment.patient}
            onViewPatientDashboard={handleNavigateToPatientDashboard}
          />

          {/* Appointment Details Card */}
          <AppointmentDetailsCard appointment={appointment} />

          {/* Consultation History Section */}
          <ConsultationHistorySection 
            lastConsultationNotes={appointment.lastConsultationNotes}
          />
        </div>

        {/* Right Column - Internal Notes */}
        <div className="lg:col-span-1">
          <InternalNotesSection 
            notes={internalNotes}
            onNotesChange={setInternalNotes}
            onSave={handleSaveNotes}
            isSaving={isSaving}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button
          variant="outline"
          onClick={handleNavigateToDoctorDashboard}
          className="flex items-center gap-2"
        >
          <SafeIcon name="ArrowLeft" className="h-4 w-4" />
          Back to Dashboard
        </Button>
        <Button
          variant="default"
          onClick={handleNavigateToPatientDashboard}
          className="flex items-center gap-2"
        >
          <SafeIcon name="User" className="h-4 w-4" />
          View Patient Dashboard
        </Button>
      </div>
    </div>
  )
}
