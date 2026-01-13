
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import SafeIcon from '@/components/common/SafeIcon'

interface ConsultationHistorySectionProps {
  lastConsultationNotes: string
}

export default function ConsultationHistorySection({ 
  lastConsultationNotes 
}: ConsultationHistorySectionProps) {
  return (
    <Card className="medical-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Consultation History</span>
          <SafeIcon name="History" className="h-5 w-5 text-secondary" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-secondary/5 rounded-lg p-4 border border-secondary/10">
          <p className="text-xs font-medium text-muted-foreground uppercase mb-3">
            Last Consultation Notes
          </p>
          <p className="text-sm text-foreground leading-relaxed">
            {lastConsultationNotes}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase">Total Visits</p>
            <p className="text-2xl font-bold text-primary">5</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase">Last Visit</p>
            <p className="text-sm text-foreground">2025-10-15</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
