
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { DoctorAppointmentDetailModel } from '@/data/appointment'

interface AppointmentDetailsCardProps {
  appointment: DoctorAppointmentDetailModel
}

export default function AppointmentDetailsCard({ appointment }: AppointmentDetailsCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00')
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <Card className="medical-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Appointment Details</span>
          <SafeIcon name="Calendar" className="h-5 w-5 text-primary" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase">Date</p>
            <p className="text-sm font-semibold text-foreground">
              {formatDate(appointment.date)}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase">Time</p>
            <p className="text-sm font-semibold text-foreground">
              {appointment.timeStart} - {appointment.timeEnd}
            </p>
          </div>
        </div>

        {/* Service & Doctor */}
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase">Service</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <SafeIcon 
                  name={appointment.service.iconName} 
                  className="h-5 w-5 text-primary" 
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {appointment.service.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {appointment.service.durationMinutes} minutes
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase">Doctor</p>
            <p className="text-sm font-semibold text-foreground">
              {appointment.doctor.firstName} {appointment.doctor.lastName}
            </p>
            <p className="text-xs text-muted-foreground">
              {appointment.doctor.specialty}
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase">Status</p>
          <Badge variant="outline" className="w-fit">
            {appointment.status}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
