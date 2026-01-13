
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import NotificationToggleGroup from '@/components/notifications-settings/NotificationToggleGroup.tsx'
import type { NotificationSettingModel } from '@/data/settings'

interface NotificationPreferenceCardProps {
  setting: NotificationSettingModel
  index: number
  onToggle: (index: number, key: 'forAppointments' | 'forPromotions' | 'forReminders') => void
}

export default function NotificationPreferenceCard({
  setting,
  index,
  onToggle,
}: NotificationPreferenceCardProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'Email':
        return 'Mail'
      case 'SMS':
        return 'MessageSquare'
      case 'InApp':
        return 'Bell'
      default:
        return 'Bell'
    }
  }

  const getDescription = (type: string) => {
    switch (type) {
      case 'Email':
        return 'Receive notifications via email to your registered email address'
      case 'SMS':
        return 'Receive notifications via SMS text message to your phone'
      case 'InApp':
        return 'Receive notifications within the MediBook application'
      default:
        return ''
    }
  }

  const isAnyEnabled =
    setting.forAppointments || setting.forPromotions || setting.forReminders

  return (
    <Card className="border-border hover:border-primary/30 transition-colors">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <SafeIcon
                name={getIcon(setting.type)}
                className="h-5 w-5 text-primary"
              />
            </div>
            <div>
              <CardTitle className="text-lg">{setting.type} Notifications</CardTitle>
              <CardDescription className="mt-1">
                {getDescription(setting.type)}
              </CardDescription>
            </div>
          </div>
          <div
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              isAnyEnabled
                ? 'bg-secondary/10 text-secondary border border-secondary/20'
                : 'bg-muted text-muted-foreground border border-border'
            }`}
          >
            {isAnyEnabled ? 'Enabled' : 'Disabled'}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <NotificationToggleGroup
          setting={setting}
          index={index}
          onToggle={onToggle}
        />
      </CardContent>
    </Card>
  )
}
