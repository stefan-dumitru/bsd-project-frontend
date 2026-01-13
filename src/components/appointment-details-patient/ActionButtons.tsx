
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { AppointmentStatus } from '@/data/appointment'

interface ActionButtonsProps {
  onReschedule: () => void
  onCancel: () => void
  appointmentStatus: AppointmentStatus
}

export default function ActionButtons({
  onReschedule,
  onCancel,
  appointmentStatus,
}: ActionButtonsProps) {
  const isUpcoming = appointmentStatus === AppointmentStatus.Scheduled
  const isCompleted = appointmentStatus === AppointmentStatus.Completed
  const isCancelled = appointmentStatus === AppointmentStatus.Cancelled

  return (
    <div className="medical-card sticky top-24 space-y-3">
      <h3 className="font-semibold text-foreground mb-4">Actions</h3>

      {isUpcoming && (
        <>
          <Button
            onClick={onReschedule}
            className="w-full"
            variant="default"
          >
            <SafeIcon name="Calendar" className="mr-2 h-4 w-4" />
            Reschedule Appointment
          </Button>

          <Button
            onClick={onCancel}
            variant="outline"
            className="w-full text-destructive hover:text-destructive"
          >
            <SafeIcon name="X" className="mr-2 h-4 w-4" />
            Cancel Appointment
          </Button>
        </>
      )}

      {isCompleted && (
        <>
          <Button
            onClick={onReschedule}
            className="w-full"
            variant="default"
          >
            <SafeIcon name="Calendar" className="mr-2 h-4 w-4" />
            Book Another Appointment
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.location.href = './appointment-history.html'
              }
            }}
          >
            <SafeIcon name="ArrowLeft" className="mr-2 h-4 w-4" />
            View History
          </Button>
        </>
      )}

      {isCancelled && (
        <Button
          onClick={onReschedule}
          className="w-full"
          variant="default"
        >
          <SafeIcon name="Calendar" className="mr-2 h-4 w-4" />
          Book New Appointment
        </Button>
      )}

      {/* Additional Info Section */}
      <div className="mt-6 pt-6 border-t border-border space-y-4">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <SafeIcon name="AlertCircle" className="h-4 w-4 text-accent" />
            Need Help?
          </h4>
          <p className="text-xs text-muted-foreground">
            If you need to reschedule or have questions about your appointment, contact us.
          </p>
        </div>

        <Button
          variant="ghost"
          className="w-full justify-start text-primary hover:text-primary/80"
          onClick={() => {
            if (typeof window !== 'undefined') {
              // In a real app, this would open a contact form or chat
              alert('Contact support: support@medibook.com or +1 (555) 123-4567')
            }
          }}
        >
          <SafeIcon name="MessageSquare" className="mr-2 h-4 w-4" />
          Contact Support
        </Button>
      </div>

      {/* Cancellation Policy */}
      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground">
          <SafeIcon name="Info" className="h-3 w-3 inline mr-1" />
          Cancellations must be made at least 24 hours before the appointment.
        </p>
      </div>
    </div>
  )
}
