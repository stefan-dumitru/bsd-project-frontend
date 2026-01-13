
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { PatientModel } from '@/data/user'

interface PatientInfoCardProps {
  patient: PatientModel
  onViewPatientDashboard: () => void
}

export default function PatientInfoCard({ 
  patient, 
  onViewPatientDashboard 
}: PatientInfoCardProps) {
  const initials = `${patient.firstName.charAt(0)}${patient.lastName.charAt(0)}`.toUpperCase()

  return (
    <Card className="medical-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Patient Information</span>
          <SafeIcon name="User" className="h-5 w-5 text-primary" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Patient Header */}
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={patient.profileImageUrl} alt={`${patient.firstName} ${patient.lastName}`} />
            <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground">
              {patient.firstName} {patient.lastName}
            </h3>
            <p className="text-sm text-muted-foreground">Patient ID: {patient.id}</p>
            <Button
              variant="link"
              className="p-0 h-auto text-primary mt-2"
              onClick={onViewPatientDashboard}
            >
              View Full Profile →
            </Button>
          </div>
        </div>

        {/* Patient Details Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase">Email</p>
            <p className="text-sm text-foreground flex items-center gap-2">
              <SafeIcon name="Mail" className="h-4 w-4 text-muted-foreground" />
              {patient.email}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase">Phone</p>
            <p className="text-sm text-foreground flex items-center gap-2">
              <SafeIcon name="Phone" className="h-4 w-4 text-muted-foreground" />
              {patient.phone}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase">Date of Birth</p>
            <p className="text-sm text-foreground">{patient.dateOfBirth}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase">Address</p>
            <p className="text-sm text-foreground">{patient.address}</p>
          </div>
        </div>

        {/* Medical History Summary */}
        <div className="bg-secondary/5 rounded-lg p-4 border border-secondary/10">
          <p className="text-xs font-medium text-muted-foreground uppercase mb-2">Medical History Summary</p>
          <p className="text-sm text-foreground leading-relaxed">
            {patient.medicalHistorySummary}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
