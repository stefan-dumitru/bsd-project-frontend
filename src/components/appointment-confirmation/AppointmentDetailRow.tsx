
import SafeIcon from '@/components/common/SafeIcon'

interface AppointmentDetailRowProps {
  label: string
  value: string
  icon?: string
}

export default function AppointmentDetailRow({
  label,
  value,
  icon,
}: AppointmentDetailRowProps) {
  return (
    <div className="flex items-start justify-between py-2">
      <div className="flex items-center gap-2">
        {icon && (
          <SafeIcon name={icon} className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
        )}
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span className="text-sm font-medium text-foreground text-right max-w-xs">
        {value}
      </span>
    </div>
  )
}
