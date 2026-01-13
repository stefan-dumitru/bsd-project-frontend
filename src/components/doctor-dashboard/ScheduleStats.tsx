
import { Card, CardContent } from '@/components/ui/card.tsx'
import SafeIcon from '@/components/common/SafeIcon'

interface ScheduleStatsProps {
  label: string
  value: number
  icon: string
  color: 'primary' | 'secondary' | 'accent'
}

export default function ScheduleStats({
  label,
  value,
  icon,
  color,
}: ScheduleStatsProps) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    accent: 'bg-accent/10 text-accent',
  }

  return (
    <Card className="medical-card">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{label}</p>
            <p className="text-3xl font-bold text-foreground">{value}</p>
          </div>
          <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${colorClasses[color]}`}>
            <SafeIcon name={icon} className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
