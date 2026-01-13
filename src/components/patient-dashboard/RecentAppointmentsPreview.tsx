
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { AppointmentStatus } from '@/data/appointment'
import type { AppointmentListItemModel } from '@/data/appointment'

interface RecentAppointmentsPreviewProps {
  appointments: AppointmentListItemModel[]
}

export default function RecentAppointmentsPreview({ appointments }: RecentAppointmentsPreviewProps) {
  const getStatusBadgeClass = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.Scheduled:
        return 'status-badge-confirmed'
      case AppointmentStatus.Completed:
        return 'status-badge-completed'
      case AppointmentStatus.Cancelled:
        return 'status-badge-cancelled'
      case AppointmentStatus.Pending:
        return 'status-badge-pending'
      default:
        return 'status-badge-completed'
    }
  }

  const getStatusIcon = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.Scheduled:
        return 'CheckCircle'
      case AppointmentStatus.Completed:
        return 'CheckCircle2'
      case AppointmentStatus.Cancelled:
        return 'XCircle'
      case AppointmentStatus.Pending:
        return 'Clock'
      default:
        return 'Circle'
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>Appointment History</CardTitle>
          <CardDescription>Your recent appointments</CardDescription>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            if (typeof window !== 'undefined') {
              window.location.href = './appointment-history.html'
            }
          }}
        >
          View All
          <SafeIcon name="ArrowRight" className="ml-2 h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-8">
              <SafeIcon name="Calendar" className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No appointments yet</p>
            </div>
          ) : (
            appointments.map((appointment) => {
              const appointmentDate = new Date(appointment.date)
              const formattedDate = appointmentDate.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })

              return (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.location.href = './appointment-details-patient.html'
                    }
                  }}
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                      <SafeIcon name={appointment.service.iconName} className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">
                        {appointment.service.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Dr. {appointment.doctor.firstName} {appointment.doctor.lastName} • {formattedDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`status-badge ${getStatusBadgeClass(appointment.status)}`}>
                      <SafeIcon name={getStatusIcon(appointment.status)} className="mr-1 h-3 w-3" />
                      {appointment.status}
                    </span>
                    <SafeIcon name="ChevronRight" className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
