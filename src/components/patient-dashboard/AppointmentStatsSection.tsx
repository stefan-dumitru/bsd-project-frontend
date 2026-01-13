
import { Card, CardContent } from '@/components/ui/card.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { DashboardSummaryModel } from '@/data/user'

interface AppointmentStatsSectionProps {
  summary: DashboardSummaryModel
}

export default function AppointmentStatsSection({ summary }: AppointmentStatsSectionProps) {
  const lastVisitDate = new Date(summary.lastVisitDate)
  const formattedLastVisit = lastVisitDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  const stats = [
    {
      label: 'Total Appointments',
      value: summary.totalAppointments.toString(),
      icon: 'Calendar',
      color: 'primary',
    },
    {
      label: 'Last Visit',
      value: formattedLastVisit,
      icon: 'Clock',
      color: 'secondary',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border border-border">
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${
                  stat.color === 'primary' ? 'bg-primary/10' : 'bg-secondary/10'
                }`}>
                  <SafeIcon
                    name={stat.icon}
                    className={`h-4 w-4 ${stat.color === 'primary' ? 'text-primary' : 'text-secondary'}`}
                  />
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
