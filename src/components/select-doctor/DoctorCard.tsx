
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { DoctorSummaryModel } from '@/data/doctor'

interface DoctorCardProps {
  doctor: DoctorSummaryModel
  isSelected: boolean
  onSelect: () => void
}

export default function DoctorCard({ doctor, isSelected, onSelect }: DoctorCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-all duration-200 hover:shadow-card ${
        isSelected
          ? 'ring-2 ring-primary border-primary bg-primary/5'
          : 'hover:border-primary/50'
      }`}
      onClick={onSelect}
    >
      <CardHeader className="pb-4">
        {/* Doctor Image */}
        <div className="mb-4 -mx-6 -mt-6 h-40 bg-gradient-to-b from-primary/10 to-secondary/10 flex items-center justify-center overflow-hidden rounded-t-lg">
          <img
            src={doctor.profileImageUrl}
            alt={doctor.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Doctor Info */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg">{doctor.name}</CardTitle>
            <CardDescription className="text-sm mt-1">
              {doctor.specialty}
            </CardDescription>
          </div>
          {isSelected && (
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
              <SafeIcon name="Check" className="h-4 w-4 text-primary-foreground" />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <SafeIcon
                key={i}
                name="Star"
                className={`h-4 w-4 ${
                  i < Math.floor(Number(doctor.rating))
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-muted-foreground'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-foreground">{doctor.rating}</span>
        </div>

        {/* Consultation Fee */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-sm text-muted-foreground">Consultation Fee</span>
          <span className="text-lg font-semibold text-primary">
            {doctor.consultationFee}
          </span>
        </div>

        {/* Selection Badge */}
        {isSelected && (
          <Badge className="w-full justify-center py-2 bg-primary text-primary-foreground">
            <SafeIcon name="Check" className="h-3 w-3 mr-1" />
            Selected
          </Badge>
        )}
      </CardContent>
    </Card>
  )
}
