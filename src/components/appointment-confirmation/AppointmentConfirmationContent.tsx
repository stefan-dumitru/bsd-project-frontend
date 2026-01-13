
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Separator } from '@/components/ui/separator.tsx'
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import AppointmentDetailRow from '@/components/appointment-confirmation/AppointmentDetailRow.tsx'
import ConfirmationActions from '@/components/appointment-confirmation/ConfirmationActions.tsx'
import { mockDetailedAppointment } from '@/data/appointment'

export default function AppointmentConfirmationContent() {
  const [isConfirming, setIsConfirming] = useState(false)

  const appointment = mockDetailedAppointment
  const doctor = appointment.doctor
  const service = appointment.service

  // Format date for display
  const appointmentDate = new Date(appointment.date)
  const formattedDate = appointmentDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const handleConfirm = () => {
    setIsConfirming(true)
    // Simulate confirmation delay
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        window.location.href = './appointment-details-patient.html'
      }
    }, 500)
  }

  const handleEditService = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './select-service.html'
    }
  }

  const handleEditDoctor = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './select-doctor.html'
    }
  }

  const handleEditTime = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './select-time-slot.html'
    }
  }

  const handleCancel = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './patient-dashboard.html'
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-8 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Confirm Your Appointment</h1>
        <p className="text-muted-foreground">
          Please review all details below before confirming your booking
        </p>
      </div>

      {/* Main Confirmation Card */}
      <Card className="medical-card mb-6">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">Appointment Summary</CardTitle>
              <CardDescription>Review your appointment details</CardDescription>
            </div>
            <Badge variant="outline" className="status-badge-pending">
              Pending Confirmation
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Service Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <SafeIcon name="Stethoscope" className="h-4 w-4 text-primary" />
              Service
            </h3>
            <AppointmentDetailRow
              label="Service Name"
              value={service.name}
              icon="Pill"
            />
            <AppointmentDetailRow
              label="Description"
              value={service.description}
              icon="Info"
            />
            <AppointmentDetailRow
              label="Duration"
              value={`${service.durationMinutes} minutes`}
              icon="Clock"
            />
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleEditService}
                className="text-primary hover:text-primary hover:bg-primary/10"
              >
                <SafeIcon name="Edit2" className="h-4 w-4 mr-2" />
                Edit Service
              </Button>
            </div>
          </div>

          <Separator />

          {/* Doctor Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <SafeIcon name="User" className="h-4 w-4 text-primary" />
              Doctor
            </h3>
            <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <SafeIcon name="User" className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">
                  {doctor.firstName} {doctor.lastName}
                </p>
                <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
              </div>
            </div>
            <AppointmentDetailRow
              label="Office Location"
              value={doctor.officeLocation}
              icon="MapPin"
            />
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleEditDoctor}
                className="text-primary hover:text-primary hover:bg-primary/10"
              >
                <SafeIcon name="Edit2" className="h-4 w-4 mr-2" />
                Edit Doctor
              </Button>
            </div>
          </div>

          <Separator />

          {/* Date & Time Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <SafeIcon name="Calendar" className="h-4 w-4 text-primary" />
              Date & Time
            </h3>
            <AppointmentDetailRow
              label="Date"
              value={formattedDate}
              icon="Calendar"
            />
            <AppointmentDetailRow
              label="Time"
              value={`${appointment.timeStart} - ${appointment.timeEnd}`}
              icon="Clock"
            />
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleEditTime}
                className="text-primary hover:text-primary hover:bg-primary/10"
              >
                <SafeIcon name="Edit2" className="h-4 w-4 mr-2" />
                Edit Time
              </Button>
            </div>
          </div>

          <Separator />

          {/* Cost Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <SafeIcon name="DollarSign" className="h-4 w-4 text-primary" />
              Cost
            </h3>
            <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-muted-foreground">Service Fee</span>
                <span className="font-semibold text-foreground">{service.price}</span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-muted-foreground">Booking Fee</span>
                <span className="font-semibold text-foreground">€0.00</span>
              </div>
              <Separator className="my-3" />
              <div className="flex justify-between items-center">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-lg font-bold text-primary">{appointment.totalCost}</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Payment status: <span className="font-semibold">{appointment.paymentStatus}</span>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Important Notes */}
      <Card className="bg-accent/5 border-accent/20 mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <SafeIcon name="AlertCircle" className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="font-semibold text-foreground text-sm">Important Information</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Please arrive 10 minutes before your appointment</li>
                <li>• Bring a valid ID and insurance card if applicable</li>
                <li>• You will receive a confirmation email shortly</li>
                <li>• To cancel or reschedule, contact us at least 24 hours in advance</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <ConfirmationActions
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        isConfirming={isConfirming}
      />
    </div>
  )
}
