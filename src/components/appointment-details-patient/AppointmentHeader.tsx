
import SafeIcon from '@/components/common/SafeIcon'
import { Badge } from '@/components/ui/badge.tsx'
import type { AppointmentDetailsModel } from '@/data/appointment'
import { AppointmentStatus } from '@/data/appointment'

interface AppointmentHeaderProps {
  appointment: AppointmentDetailsModel
}

export default function AppointmentHeader({ appointment }: AppointmentHeaderProps) {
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
        return 'status-badge-confirmed'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="medical-card">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-foreground">
              {appointment.service.name}
            </h1>
            <Badge className={`status-badge ${getStatusBadgeClass(appointment.status)}`}>
              {appointment.status}
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Appointment ID: <span className="font-mono text-sm">{appointment.id}</span>
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end space-y-2">
          <div className="flex items-center space-x-2 text-lg font-semibold text-foreground">
            <SafeIcon name="Calendar" className="h-5 w-5 text-primary" />
            <span>{formatDate(appointment.date)}</span>
          </div>
          <div className="flex items-center space-x-2 text-lg font-semibold text-foreground">
            <SafeIcon name="Clock" className="h-5 w-5 text-primary" />
            <span>
              {appointment.timeStart} - {appointment.timeEnd}
            </span>
          </div>
        </div>
      </div>

      {/* Payment Status */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Service Cost</p>
            <p className="text-lg font-bold text-foreground mt-1">{appointment.service.price}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Total Cost</p>
            <p className="text-lg font-bold text-foreground mt-1">{appointment.totalCost}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Payment Status</p>
            <p className={`text-lg font-bold mt-1 ${
              appointment.paymentStatus === 'Paid' ? 'text-secondary' : 'text-accent'
            }`}>
              {appointment.paymentStatus}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Booked On</p>
            <p className="text-lg font-bold text-foreground mt-1">
              {new Date(appointment.bookingDate + 'T00:00:00').toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
