
import { Switch } from '@/components/ui/switch.tsx'
import { Label } from '@/components/ui/label.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { NotificationSettingModel } from '@/data/settings'

interface NotificationToggleGroupProps {
  setting: NotificationSettingModel
  index: number
  onToggle: (index: number, key: 'forAppointments' | 'forPromotions' | 'forReminders') => void
}

export default function NotificationToggleGroup({
  setting,
  index,
  onToggle,
}: NotificationToggleGroupProps) {
  const toggleOptions = [
    {
      key: 'forAppointments' as const,
      label: 'Appointment Updates',
      description: 'Booking confirmations, rescheduling, and cancellations',
      icon: 'Calendar',
    },
    {
      key: 'forReminders' as const,
      label: 'Appointment Reminders',
      description: 'Reminders before your scheduled appointments',
      icon: 'Clock',
    },
    {
      key: 'forPromotions' as const,
      label: 'Promotions & Updates',
      description: 'New services, special offers, and clinic announcements',
      icon: 'Megaphone',
    },
  ]

  return (
    <div className="space-y-4">
      {toggleOptions.map((option) => (
        <div
          key={option.key}
          className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-muted rounded-lg mt-0.5">
              <SafeIcon
                name={option.icon}
                className="h-4 w-4 text-muted-foreground"
              />
            </div>
            <div className="flex-1">
              <Label className="text-sm font-medium text-foreground cursor-pointer">
                {option.label}
              </Label>
              <p className="text-xs text-muted-foreground mt-1">
                {option.description}
              </p>
            </div>
          </div>
          <Switch
            checked={setting[option.key]}
            onCheckedChange={() => onToggle(index, option.key)}
            className="ml-4"
          />
        </div>
      ))}
    </div>
  )
}
