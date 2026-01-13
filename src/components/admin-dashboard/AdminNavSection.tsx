
import type { AdminNavLinkModel } from '@/data/admin'
import AdminNavCard from './AdminNavCard'

interface AdminNavSectionProps {
  navLinks: AdminNavLinkModel[]
}

export default function AdminNavSection({ navLinks }: AdminNavSectionProps) {
  const navigationMap: Record<string, string> = {
    manage_users: './manage-users.html',
    manage_doctors: './manage-doctors.html',
    manage_services: './manage-services.html',
    configure_hours: './configure-working-hours.html',
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-6">
        Management Tools
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {navLinks.map((link) => (
          <AdminNavCard
            key={link.id}
            title={link.title}
            description={link.description}
            icon={link.iconName}
            href={navigationMap[link.id] || link.url}
          />
        ))}
      </div>
    </div>
  )
}
