
import { mockAdminStats, mockAdminNavLinks } from '@/data/admin'
import AdminStatsSection from './AdminStatsSection.jsx'
import AdminNavSection from './AdminNavSection.jsx'

export default function AdminDashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Manage clinic operations, users, doctors, services, and schedules
        </p>
      </div>

      {/* Statistics Section */}
      <AdminStatsSection stats={mockAdminStats} />

      {/* Navigation Cards Section */}
      <AdminNavSection navLinks={mockAdminNavLinks} />
    </div>
  )
}
