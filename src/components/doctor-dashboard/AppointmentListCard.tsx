
import { Card, CardContent } from '@/components/ui/card.tsx'
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { type DoctorAppointmentModel, AppointmentStatus } from '@/data/appointment'

interface AppointmentListCardProps {
  appointment: DoctorAppointmentModel
  onClick: () => void
}

export default function AppointmentListCard({
  appointment,
  onClick,
}: AppointmentListCardProps) {
  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.Scheduled:
        return 'bg-secondary/10 text-secondary border-secondary/20'
      case AppointmentStatus.Completed:
        return 'bg-muted text-muted-foreground border-border'
      case AppointmentStatus.Cancelled:
        return 'bg-destructive/10 text-destructive border-destructive/20'
      case AppointmentStatus.Pending:
        return 'bg-accent/10 text-accent border-accent/20'
      default:
        return 'bg-muted text-muted-foreground border-border'
    }
  }

  const getStatusIcon = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.Scheduled:
        return 'Clock'
      case AppointmentStatus.Completed:
        return 'CheckCircle'
      case AppointmentStatus.Cancelled:
        return 'XCircle'
      case AppointmentStatus.Pending:
        return 'AlertCircle'
      default:
        return 'Circle'
    }
  }

  const appointmentTime = `${appointment.timeStart} - ${appointment.timeEnd}`
  const patientBadge = appointment.isNewPatient ? 'New Patient' : 'Returning'

  return (
    <Card
      className="medical-card cursor-pointer hover:shadow-card transition-shadow"
      onClick={onClick}
    >
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left Section - Time & Service */}
          <div className="flex gap-4 flex-1">
            <div className="flex flex-col items-center justify-start">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <SafeIcon name="Clock" className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-foreground">{appointmentTime}</h3>
                <Badge variant="outline" className="text-xs">
                  {patientBadge}
                </Badge>
              </div>
              <p className="text-sm font-medium text-foreground mb-1">
                {appointment.patientName}
              </p>
              <p className="text-sm text-muted-foreground">
                {appointment.service.name}
              </p>
            </div>
          </div>

          {/* Right Section - Status & Action */}
          <div className="flex items-center gap-4 md:justify-end">
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={`status-badge ${getStatusColor(appointment.status)}`}
              >
                <SafeIcon
                  name={getStatusIcon(appointment.status)}
                  className="h-3 w-3 mr-1"
                />
                {appointment.status}
              </Badge>
            </div>
            <SafeIcon
              name="ChevronRight"
              className="h-5 w-5 text-muted-foreground hidden md:block"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
