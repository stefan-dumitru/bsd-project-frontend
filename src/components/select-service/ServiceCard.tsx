
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { ServiceModel } from '@/data/service'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  service: ServiceModel
  isSelected: boolean
  onSelect: (serviceId: string) => void
}

export default function ServiceCard({ service, isSelected, onSelect }: ServiceCardProps) {
  return (
    <Card
      className={cn(
        'cursor-pointer transition-all duration-200 hover:shadow-card',
        isSelected && 'ring-2 ring-primary border-primary shadow-card'
      )}
      onClick={() => onSelect(service.id)}
    >
      {/* Service Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
        <img
          src={service.imageUrl}
          alt={service.name}
          className="w-full h-full object-cover"
        />
        {isSelected && (
          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
            <div className="bg-primary rounded-full p-3">
              <SafeIcon name="Check" className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
        )}
      </div>

      {/* Card Content */}
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <CardTitle className="text-lg">{service.name}</CardTitle>
            <CardDescription className="text-xs mt-1">
              {service.category}
            </CardDescription>
          </div>
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
            <SafeIcon name={service.iconName} className="h-5 w-5 text-secondary" />
          </div>
        </div>
      </CardHeader>

      {/* Card Body */}
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {service.description}
        </p>

        {/* Service Details */}
        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground font-medium">Duration</p>
            <p className="text-sm font-semibold text-foreground">
              {service.durationMinutes} min
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground font-medium">Price</p>
            <p className="text-sm font-semibold text-primary">
              {service.price}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
