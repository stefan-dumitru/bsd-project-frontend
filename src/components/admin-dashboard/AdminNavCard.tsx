
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon.tsx'

interface AdminNavCardProps {
  title: string
  description: string
  icon: string
  href: string
}

export default function AdminNavCard({
  title,
  description,
  icon,
  href
}: AdminNavCardProps) {
  return (
    <a href={href} className="group">
      <div className="medical-card h-full transition-all duration-300 hover:shadow-lg hover:border-primary/50 cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {description}
            </p>
          </div>
          <div className="ml-4 p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <SafeIcon name={icon} size={24} />
          </div>
        </div>
        <div className="flex items-center text-primary text-sm font-medium group-hover:translate-x-1 transition-transform">
          <span>Go to {title}</span>
          <SafeIcon name="ArrowRight" size={16} className="ml-2" />
        </div>
      </div>
    </a>
  )
}
