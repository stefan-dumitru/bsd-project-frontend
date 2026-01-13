
import type { AdminStatsModel } from '@/data/admin'
import AdminStatsCard from './AdminStatsCard'
import SafeIcon from '@/components/common/SafeIcon'

interface AdminStatsSectionProps {
  stats: AdminStatsModel
}

type CardColor = 'primary' | 'secondary' | 'accent'

interface StatCard {
  label: string
  value: string
  icon: string
  color: CardColor
  description: string
}

export default function AdminStatsSection({ stats }: AdminStatsSectionProps) {
  const statCards: StatCard[] = [
    {
      label: 'Total Users',
      value: stats.totalUsers.toString(),
      icon: 'Users',
      color: 'primary',
      description: 'Active and inactive users'
    },
    {
      label: 'Active Doctors',
      value: stats.activeDoctors.toString(),
      icon: 'Stethoscope',
      color: 'secondary',
      description: 'Currently available'
    },
    {
      label: 'Appointments Today',
      value: stats.appointmentsToday.toString(),
      icon: 'Calendar',
      color: 'accent',
      description: 'Scheduled for today'
    },
    {
      label: 'Recent Revenue',
      value: stats.recentRevenueMetric,
      icon: 'TrendingUp',
      color: 'primary',
      description: 'Last 30 days'
    },
  ]

  return (
    <div className="mb-12">
      <h2 className="text-xl font-semibold text-foreground mb-6">
        Key Statistics
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <AdminStatsCard
            key={card.label}
            label={card.label}
            value={card.value}
            icon={card.icon}
            color={card.color}
            description={card.description}
          />
        ))}
      </div>
    </div>
  )
}
