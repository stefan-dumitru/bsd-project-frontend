
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import SafeIcon from '@/components/common/SafeIcon'

export default function QuickActionsSection() {
  const actions = [
    {
      label: 'Book Appointment',
      description: 'Schedule a new appointment',
      icon: 'Plus',
      href: './select-service.html',
      variant: 'default' as const,
    },
    {
      label: 'View History',
      description: 'See all past appointments',
      icon: 'History',
      href: './appointment-history.html',
      variant: 'outline' as const,
    },
    {
      label: 'Profile Settings',
      description: 'Update your information',
      icon: 'Settings',
      href: './profile-settings-patient.html',
      variant: 'outline' as const,
    },
    {
      label: 'Notifications',
      description: 'Manage preferences',
      icon: 'Bell',
      href: './notifications-settings.html',
      variant: 'outline' as const,
    },
  ]

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common tasks</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant={action.variant}
            className="w-full justify-start h-auto py-3 px-4"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.location.href = action.href
              }
            }}
          >
            <SafeIcon name={action.icon} className="mr-3 h-5 w-5" />
            <div className="text-left">
              <p className="text-sm font-semibold">{action.label}</p>
              <p className="text-xs opacity-75">{action.description}</p>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
