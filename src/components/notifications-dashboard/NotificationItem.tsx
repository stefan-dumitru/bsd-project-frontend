
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { NotificationItemModel } from '@/data/notification'

interface NotificationItemProps {
  notification: NotificationItemModel
}

export default function NotificationItem({ notification }: NotificationItemProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Appointment':
        return 'Calendar'
      case 'System':
        return 'Settings'
      case 'Billing':
        return 'CreditCard'
      case 'Reminder':
        return 'Clock'
      default:
        return 'Bell'
    }
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'Appointment':
        return 'bg-primary/10 text-primary border-primary/20'
      case 'System':
        return 'bg-secondary/10 text-secondary border-secondary/20'
      case 'Billing':
        return 'bg-accent/10 text-accent border-accent/20'
      case 'Reminder':
        return 'bg-orange-100 text-orange-700 border-orange-200'
      default:
        return 'bg-muted text-muted-foreground border-border'
    }
  }

  const handleNavigate = () => {
    if (notification.relatedPageId) {
      // Map page_id to route
      const pageRoutes: Record<string, string> = {
        appointment_details_patient: './appointment-details-patient.html',
        profile_settings_patient: './profile-settings-patient.html',
        doctor_appointment_detail: './doctor-appointment-detail.html',
        profile_settings_doctor: './profile-settings-doctor.html',
      }
      const route = pageRoutes[notification.relatedPageId]
      if (route && typeof window !== 'undefined') {
        window.location.href = route
      }
    }
  }

  return (
    <div
      className={`medical-card transition-all hover:shadow-card ${
        !notification.isRead ? 'border-primary/30 bg-primary/5' : ''
      }`}
    >
      <div className="flex gap-4">
        {/* Icon */}
        <div className="flex-shrink-0">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-muted">
            <SafeIcon
              name={getTypeIcon(notification.type)}
              className="h-6 w-6 text-muted-foreground"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getTypeBadgeColor(
                    notification.type
                  )}`}
                >
                  {notification.type}
                </span>
                {!notification.isRead && (
                  <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-primary"></span>
                )}
              </div>
              <p className="text-foreground text-sm leading-relaxed">
                {notification.message}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {notification.timestamp}
              </p>
            </div>

            {/* Actions */}
            <div className="flex-shrink-0 flex items-center gap-2">
              {notification.relatedPageId && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleNavigate}
                  className="flex items-center gap-1"
                >
                  <span className="hidden sm:inline">View</span>
                  <SafeIcon name="ArrowRight" className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                title={notification.isRead ? 'Mark as unread' : 'Mark as read'}
              >
                <SafeIcon
                  name={notification.isRead ? 'Mail' : 'MailOpen'}
                  className="h-4 w-4"
                />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
