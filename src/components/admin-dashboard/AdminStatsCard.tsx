
import SafeIcon from '@/components/common/SafeIcon.tsx'

interface AdminStatsCardProps {
  label: string
  value: string
  icon: string
  color: 'primary' | 'secondary' | 'accent'
  description: string
}

export default function AdminStatsCard({
  label,
  value,
  icon,
  color,
  description
}: AdminStatsCardProps) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    accent: 'bg-accent/10 text-accent'
  }

  return (
    <div className="medical-card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">
            {label}
          </p>
          <p className="text-3xl font-bold text-foreground">
            {value}
          </p>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <SafeIcon name={icon} size={24} />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  )
}
