
import { Button } from '@/components/ui/button.tsx'
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { ServiceManagementModel } from '@/data/service'

interface ServiceCardProps {
  service: ServiceManagementModel
  onEdit: (service: ServiceManagementModel) => void
  onDelete: (serviceId: string) => void
  onToggleActive: (serviceId: string) => void
}

export default function ServiceCard({
  service,
  onEdit,
  onDelete,
  onToggleActive,
}: ServiceCardProps) {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      General: 'bg-blue-100 text-blue-800',
      Dental: 'bg-green-100 text-green-800',
      Dermatology: 'bg-purple-100 text-purple-800',
      Beauty: 'bg-pink-100 text-pink-800',
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="medical-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 flex-1">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 flex-shrink-0">
            <SafeIcon
              name={service.iconName}
              className="h-6 w-6 text-primary"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground">{service.name}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
              {service.description}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Category</span>
          <Badge className={getCategoryColor(service.category)}>
            {service.category}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Duration</span>
          <span className="text-sm font-medium text-foreground">
            {service.durationMinutes} min
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Price</span>
          <span className="text-sm font-semibold text-foreground">
            {service.price}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Doctors</span>
          <span className="text-sm font-medium text-foreground">
            {service.associatedDoctorIds.length}
          </span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-sm text-muted-foreground">Status</span>
          <Badge
            variant={service.isActive ? 'default' : 'secondary'}
            className="cursor-pointer"
            onClick={() => onToggleActive(service.id)}
          >
            {service.isActive ? 'Active' : 'Inactive'}
          </Badge>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(service)}
          className="flex-1"
        >
          <SafeIcon name="Edit2" className="mr-2 h-4 w-4" />
          Edit
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDelete(service.id)}
          className="flex-1 text-destructive hover:text-destructive"
        >
          <SafeIcon name="Trash2" className="mr-2 h-4 w-4" />
          Delete
        </Button>
      </div>
    </div>
  )
}
