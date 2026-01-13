
interface NotificationBadgeProps {
  count: number
  variant?: 'default' | 'alert'
  className?: string
}

export default function NotificationBadge({ 
  count, 
  variant = 'default',
  className = '' 
}: NotificationBadgeProps) {
  if (count <= 0) return null

  const displayCount = count > 99 ? '99+' : count.toString()
  
  const variantClasses = {
    default: 'bg-primary text-primary-foreground',
    alert: 'bg-destructive text-destructive-foreground'
  }

  return (
    <span 
      className={`absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full ${variantClasses[variant]} ${className}`}
    >
      {displayCount}
    </span>
  )
}
