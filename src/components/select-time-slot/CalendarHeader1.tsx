
import SafeIcon from '@/components/common/SafeIcon'
import type { DoctorSummaryModel } from '@/data/doctor'
import type { ServiceModel } from '@/data/service'

interface CalendarHeaderProps {
  doctor: DoctorSummaryModel
  service: ServiceModel
  selectedDate: string
}

export default function CalendarHeader({
  doctor,
  service,
  selectedDate,
}: CalendarHeaderProps) {
  const formattedDate = new Date(selectedDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="medical-card">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Service Info */}
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <img
              src={service.imageUrl}
              alt={service.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Service
            </p>
            <h3 className="text-lg font-semibold text-foreground mt-1">
              {service.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {service.durationMinutes} min • {service.price}
            </p>
          </div>
        </div>

        {/* Doctor Info */}
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <img
              src={doctor.profileImageUrl}
              alt={doctor.name}
              className="w-16 h-16 rounded-full object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Doctor
            </p>
            <h3 className="text-lg font-semibold text-foreground mt-1">
              {doctor.name}
            </h3>
            <div className="flex items-center space-x-1 mt-1">
              <SafeIcon name="Star" className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium text-foreground">{doctor.rating}</span>
              <span className="text-sm text-muted-foreground">({doctor.specialty})</span>
            </div>
          </div>
        </div>

        {/* Selected Date */}
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
            <SafeIcon name="Calendar" className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Selected Date
            </p>
            <h3 className="text-lg font-semibold text-foreground mt-1">
              {formattedDate}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Choose your preferred time
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
