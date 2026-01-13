
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import DoctorActionMenu from '@/components/manage-doctors/DoctorActionMenu'
import type { DoctorManagementItemModel } from '@/data/doctor'

interface DoctorListCardProps {
  doctor: DoctorManagementItemModel
  onDelete: (doctorId: string) => void
}

export default function DoctorListCard({ doctor, onDelete }: DoctorListCardProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-4 space-y-4">
      {/* Header with Name and Status */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground">{doctor.name}</h3>
          <p className="text-sm text-muted-foreground mt-1">{doctor.specialty}</p>
        </div>
        <Badge
          variant={doctor.status === 'Active' ? 'default' : 'secondary'}
          className={
            doctor.status === 'Active'
              ? 'bg-secondary/20 text-secondary border-secondary/30'
              : 'bg-accent/20 text-accent border-accent/30'
          }
        >
          {doctor.status}
        </Badge>
      </div>

      {/* Email */}
      <div className="flex items-center space-x-2 text-sm">
        <SafeIcon name="Mail" className="h-4 w-4 text-muted-foreground" />
        <a
          href={`mailto:${doctor.email}`}
          className="text-primary hover:underline break-all"
        >
          {doctor.email}
        </a>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <a
          href={doctor.workingHoursLink}
          className="text-sm text-primary hover:underline flex items-center space-x-1"
        >
          <SafeIcon name="Clock" className="h-4 w-4" />
          <span>View Schedule</span>
        </a>
        <DoctorActionMenu
          doctor={doctor}
          onDelete={onDelete}
          variant="compact"
        />
      </div>
    </div>
  )
}
