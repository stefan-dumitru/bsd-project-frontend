
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'

interface NotificationEmptyProps {
  filterType: string
  filterStatus: string
  hasSearch: boolean
}

export default function NotificationEmpty({
  filterType,
  filterStatus,
  hasSearch,
}: NotificationEmptyProps) {
  let title = 'No notifications'
  let description = 'You are all caught up!'
  let icon = 'Bell'

  if (hasSearch) {
    title = 'No matching notifications'
    description = 'Try adjusting your search query or filters'
    icon = 'Search'
  } else if (filterStatus === 'unread') {
    title = 'No unread notifications'
    description = 'All your notifications have been read'
    icon = 'CheckCircle'
  } else if (filterStatus === 'read') {
    title = 'No read notifications'
    description = 'You have no archived notifications'
    icon = 'Archive'
  } else if (filterType !== 'all') {
    title = `No ${filterType.toLowerCase()} notifications`
    description = 'Try selecting a different notification type'
    icon = 'Filter'
  }

  return (
    <div className="medical-card text-center py-12">
      <div className="flex justify-center mb-4">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted">
          <SafeIcon name={icon} className="h-8 w-8 text-muted-foreground" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6">{description}</p>
      <Button asChild variant="outline">
        <a href="./notifications-settings.html">
          <SafeIcon name="Settings" className="mr-2 h-4 w-4" />
          Manage Preferences
        </a>
      </Button>
    </div>
  )
}
