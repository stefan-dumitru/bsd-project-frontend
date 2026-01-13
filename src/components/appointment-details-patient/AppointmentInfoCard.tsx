
import SafeIcon from '@/components/common/SafeIcon'
import type { AppointmentDetailsModel } from '@/data/appointment'

interface AppointmentInfoCardProps {
  appointment: AppointmentDetailsModel
}

export default function AppointmentInfoCard({ appointment }: AppointmentInfoCardProps) {
  return (
    <div className="medical-card">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
        <SafeIcon name="FileText" className="h-5 w-5 text-primary" />
        Appointment Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Service Information */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Service</p>
            <p className="text-lg font-semibold text-foreground">{appointment.service.name}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {appointment.service.description}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Duration</p>
            <p className="text-lg font-semibold text-foreground">
              {appointment.service.durationMinutes} minutes
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Category</p>
            <div className="inline-block">
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                {appointment.service.category}
              </span>
            </div>
          </div>
        </div>

        {/* Doctor Information */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-2">Doctor</p>
            <div className="flex items-start gap-3">
              <img
                src={appointment.doctor.profileImageUrl}
                alt={`${appointment.doctor.firstName} ${appointment.doctor.lastName}`}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-foreground">
                  Dr. {appointment.doctor.firstName} {appointment.doctor.lastName}
                </p>
                <p className="text-sm text-muted-foreground">{appointment.doctor.specialty}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Location</p>
            <div className="flex items-start gap-2">
              <SafeIcon name="MapPin" className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-foreground">{appointment.location}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Contact</p>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <SafeIcon name="Phone" className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm text-foreground">{appointment.doctor.phone}</p>
              </div>
              <div className="flex items-center gap-2">
                <SafeIcon name="Mail" className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm text-foreground">{appointment.doctor.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
