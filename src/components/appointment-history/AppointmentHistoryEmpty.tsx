
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'

interface AppointmentHistoryEmptyProps {
  filter: string
}

export default function AppointmentHistoryEmpty({
  filter,
}: AppointmentHistoryEmptyProps) {
  const getEmptyMessage = () => {
    switch (filter) {
      case 'Upcoming':
        return {
          title: 'No Upcoming Appointments',
          description: 'You don\'t have any scheduled appointments. Book one now to get started!',
          icon: 'Calendar',
        }
      case 'Completed':
        return {
          title: 'No Completed Appointments',
          description: 'You haven\'t completed any appointments yet.',
          icon: 'CheckCircle',
        }
      case 'Cancelled':
        return {
          title: 'No Cancelled Appointments',
          description: 'You don\'t have any cancelled appointments.',
          icon: 'XCircle',
        }
      default:
        return {
          title: 'No Appointments Found',
          description: 'You don\'t have any appointments yet. Start by booking your first appointment!',
          icon: 'Calendar',
        }
    }
  }

  const emptyState = getEmptyMessage()

  return (
    <div className="medical-card text-center py-12">
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
          <SafeIcon name={emptyState.icon} className="h-8 w-8 text-muted-foreground" />
        </div>
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-2">
        {emptyState.title}
      </h3>

      <p className="text-muted-foreground mb-6 max-w-md mx-auto">
        {emptyState.description}
      </p>

      {filter === 'All' || filter === 'Upcoming' ? (
        <Button
          onClick={() => {
            if (typeof window !== 'undefined') {
              window.location.href = './select-service.html'
            }
          }}
          className="flex items-center justify-center gap-2 mx-auto"
        >
          <SafeIcon name="Plus" className="h-4 w-4" />
          <span>Book an Appointment</span>
        </Button>
      ) : null}
    </div>
  )
}
