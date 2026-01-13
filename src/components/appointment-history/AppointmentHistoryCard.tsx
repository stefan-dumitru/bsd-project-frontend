
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { AppointmentStatus } from '@/data/appointment'
import type { AppointmentListItemModel } from '@/data/appointment'

interface AppointmentHistoryCardProps {
  appointment: AppointmentListItemModel
}

export default function AppointmentHistoryCard({
  appointment,
}: AppointmentHistoryCardProps) {
  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(`${dateString}T00:00:00`)
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  // Get status badge styling
  const getStatusBadgeClass = () => {
    switch (appointment.status) {
      case AppointmentStatus.Scheduled:
        return 'status-badge status-badge-confirmed'
      case AppointmentStatus.Completed:
        return 'status-badge status-badge-completed'
      case AppointmentStatus.Cancelled:
        return 'status-badge status-badge-cancelled'
      case AppointmentStatus.Pending:
        return 'status-badge status-badge-pending'
      default:
        return 'status-badge'
    }
  }

  // Get status icon
  const getStatusIcon = () => {
    switch (appointment.status) {
      case AppointmentStatus.Scheduled:
        return 'Clock'
      case AppointmentStatus.Completed:
        return 'CheckCircle'
      case AppointmentStatus.Cancelled:
        return 'XCircle'
      case AppointmentStatus.Pending:
        return 'AlertCircle'
      default:
        return 'Calendar'
    }
  }

  const handleViewDetails = () => {
    if (typeof window !== 'undefined') {
      window.location.href = `./appointment-details-patient.html?id=${appointment.id}`
    }
  }

  return (
    <div className="medical-card hover:shadow-card transition-shadow">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Left Section - Date & Time */}
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-lg bg-primary/10 flex flex-col items-center justify-center flex-shrink-0">
            <p className="text-xs text-muted-foreground font-medium">
              {new Date(`${appointment.date}T00:00:00`).toLocaleDateString('en-US', {
                month: 'short',
              })}
            </p>
            <p className="text-lg font-bold text-primary">
              {new Date(`${appointment.date}T00:00:00`).getDate()}
            </p>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold text-foreground">
                {appointment.service.name}
              </h3>
              <span className={getStatusBadgeClass()}>
                <SafeIcon name={getStatusIcon()} className="h-3 w-3 mr-1 inline" />
                {appointment.status}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <SafeIcon name="User" className="h-4 w-4" />
                <span>
                  {appointment.doctor.firstName} {appointment.doctor.lastName}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <SafeIcon name="Clock" className="h-4 w-4" />
                <span>
                  {appointment.timeStart} - {appointment.timeEnd}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <SafeIcon name="MapPin" className="h-4 w-4" />
                <span>{appointment.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex flex-col sm:flex-row gap-2 md:flex-col lg:flex-row">
          <Button
            variant="default"
            size="sm"
            onClick={handleViewDetails}
            className="flex items-center justify-center gap-2"
          >
            <SafeIcon name="Eye" className="h-4 w-4" />
            <span>View Details</span>
          </Button>

          {appointment.status === AppointmentStatus.Scheduled && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.location.href = `./select-time-slot.html?appointmentId=${appointment.id}`
                }
              }}
              className="flex items-center justify-center gap-2"
            >
              <SafeIcon name="Edit" className="h-4 w-4" />
              <span>Reschedule</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
