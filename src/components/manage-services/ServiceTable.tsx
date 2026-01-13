
import { Button } from '@/components/ui/button.tsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.tsx'
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { ServiceManagementModel } from '@/data/service'

interface ServiceTableProps {
  services: ServiceManagementModel[]
  onEdit: (service: ServiceManagementModel) => void
  onDelete: (serviceId: string) => void
  onToggleActive: (serviceId: string) => void
}

export default function ServiceTable({
  services,
  onEdit,
  onDelete,
  onToggleActive,
}: ServiceTableProps) {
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
    <div className="medical-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Service Name</TableHead>
            <TableHead className="font-semibold">Category</TableHead>
            <TableHead className="font-semibold">Duration</TableHead>
            <TableHead className="font-semibold">Price</TableHead>
            <TableHead className="font-semibold">Doctors</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {services.map((service) => (
            <TableRow key={service.id} className="hover:bg-muted/30">
              <TableCell>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                    <SafeIcon
                      name={service.iconName}
                      className="h-5 w-5 text-primary"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{service.name}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {service.description}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge className={getCategoryColor(service.category)}>
                  {service.category}
                </Badge>
              </TableCell>
              <TableCell className="text-foreground">
                {service.durationMinutes} min
              </TableCell>
              <TableCell className="font-medium text-foreground">
                {service.price}
              </TableCell>
              <TableCell>
                <span className="text-sm text-muted-foreground">
                  {service.associatedDoctorIds.length} doctor(s)
                </span>
              </TableCell>
              <TableCell>
                <Badge
                  variant={service.isActive ? 'default' : 'secondary'}
                  className="cursor-pointer"
                  onClick={() => onToggleActive(service.id)}
                >
                  {service.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(service)}
                    className="text-primary hover:text-primary hover:bg-primary/10"
                  >
                    <SafeIcon name="Edit2" className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(service.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <SafeIcon name="Trash2" className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
