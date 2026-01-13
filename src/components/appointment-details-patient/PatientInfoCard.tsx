
import SafeIcon from '@/components/common/SafeIcon'
import type { PatientModel } from '@/data/user'

interface PatientInfoCardProps {
  patient: PatientModel
}

export default function PatientInfoCard({ patient }: PatientInfoCardProps) {
  const calculateAge = (dateOfBirth: string) => {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  return (
    <div className="medical-card">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
        <SafeIcon name="User" className="h-5 w-5 text-primary" />
        Patient Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Info */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Full Name</p>
            <p className="text-lg font-semibold text-foreground">
              {patient.firstName} {patient.lastName}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Date of Birth</p>
            <p className="text-foreground">
              {new Date(patient.dateOfBirth + 'T00:00:00').toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
              <span className="text-muted-foreground ml-2">
                ({calculateAge(patient.dateOfBirth)} years old)
              </span>
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Address</p>
            <p className="text-foreground">{patient.address}</p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Email</p>
            <div className="flex items-center gap-2">
              <SafeIcon name="Mail" className="h-4 w-4 text-muted-foreground" />
              <p className="text-foreground">{patient.email}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Phone</p>
            <div className="flex items-center gap-2">
              <SafeIcon name="Phone" className="h-4 w-4 text-muted-foreground" />
              <p className="text-foreground">{patient.phone}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Medical History</p>
            <p className="text-foreground text-sm">{patient.medicalHistorySummary}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
