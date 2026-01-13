
import SafeIcon from '@/components/common/SafeIcon'
import { mockDoctorDetailedAppointmentView } from '@/data/appointment'

interface ConsultationHistoryCardProps {
  appointmentId: string
}

export default function ConsultationHistoryCard({ appointmentId }: ConsultationHistoryCardProps) {
  // In a real app, this would fetch history based on appointmentId
  // For now, we use mock data
  const appointment = mockDoctorDetailedAppointmentView

  return (
    <div className="medical-card">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
        <SafeIcon name="History" className="h-5 w-5 text-primary" />
        Consultation History
      </h2>

      <div className="space-y-6">
        {/* Last Consultation */}
        <div className="pb-6 border-b border-border">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold text-foreground">Last Consultation</h3>
            <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
              2025-10-15
            </span>
          </div>
          <p className="text-foreground leading-relaxed">
            {appointment.lastConsultationNotes}
          </p>
        </div>

        {/* Internal Notes (visible to patient for reference) */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">Doctor's Notes</h3>
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
            <p className="text-foreground leading-relaxed">
              {appointment.internalNotes}
            </p>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            <SafeIcon name="Info" className="h-3 w-3 inline mr-1" />
            These notes help your doctor provide better care at your next visit.
          </p>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4">
          <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <SafeIcon name="Lightbulb" className="h-4 w-4 text-secondary" />
            Preparation Tips
          </h4>
          <ul className="space-y-2 text-sm text-foreground">
            <li className="flex gap-2">
              <span className="text-secondary">•</span>
              <span>Arrive 10 minutes early to check in</span>
            </li>
            <li className="flex gap-2">
              <span className="text-secondary">•</span>
              <span>Bring your insurance card and ID</span>
            </li>
            <li className="flex gap-2">
              <span className="text-secondary">•</span>
              <span>List any medications you're currently taking</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
