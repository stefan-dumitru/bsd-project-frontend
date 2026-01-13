
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { AppointmentListItemModel } from '@/data/appointment'
import { AppointmentStatus } from '@/data/appointment'

interface UpcomingAppointmentCardProps {
  appointment: AppointmentListItemModel
}

export default function UpcomingAppointmentCard({ appointment }: UpcomingAppointmentCardProps) {
  const isUpcoming = appointment.status === AppointmentStatus.Scheduled
  
  // Format date
  const appointmentDate = new Date(appointment.date)
  const formattedDate = appointmentDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl">Next Appointment</CardTitle>
            <CardDescription>Your upcoming scheduled visit</CardDescription>
          </div>
          {isUpcoming && (
            <div className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-semibold">
              Confirmed
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Appointment Details */}
        <div className="space-y-4">
          {/* Service & Doctor */}
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                <SafeIcon name={appointment.service.iconName} className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Service</p>
                <p className="text-base font-semibold text-foreground">{appointment.service.name}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary/10">
                <SafeIcon name="User" className="h-5 w-5 text-secondary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Doctor</p>
                <p className="text-base font-semibold text-foreground">
                  Dr. {appointment.doctor.firstName} {appointment.doctor.lastName}
                </p>
              </div>
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
            <div className="flex items-center space-x-2">
              <SafeIcon name="Calendar" className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Date</p>
                <p className="text-sm font-semibold text-foreground">{formattedDate}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <SafeIcon name="Clock" className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Time</p>
                <p className="text-sm font-semibold text-foreground">
                  {appointment.timeStart} - {appointment.timeEnd}
                </p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center space-x-2 pt-2">
            <SafeIcon name="MapPin" className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="text-sm font-semibold text-foreground">{appointment.location}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t border-border">
          <Button
            variant="default"
            className="flex-1"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.location.href = './appointment-details-patient.html'
              }
            }}
          >
            <SafeIcon name="Eye" className="mr-2 h-4 w-4" />
            View Details
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.location.href = './select-time-slot.html'
              }
            }}
          >
            <SafeIcon name="RotateCw" className="mr-2 h-4 w-4" />
            Reschedule
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
