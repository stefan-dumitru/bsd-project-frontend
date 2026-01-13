
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb.tsx'
import SafeIcon from '@/components/common/SafeIcon'

interface BreadcrumbNavProps {
  currentStep: 'service' | 'doctor' | 'time' | 'confirmation'
}

export default function BreadcrumbNav({ currentStep }: BreadcrumbNavProps) {
  const steps = [
    { id: 'service', label: 'Service', href: './select-service.html' },
    { id: 'doctor', label: 'Doctor', href: './select-doctor.html' },
    { id: 'time', label: 'Time Slot', href: './select-time-slot.html' },
    { id: 'confirmation', label: 'Confirmation', href: './appointment-confirmation.html' },
  ]

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)

  return (
    <div className="mb-8">
      <Breadcrumb>
        <BreadcrumbList>
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              {index > 0 && <BreadcrumbSeparator className="mx-2" />}
              <BreadcrumbItem>
                {index < currentStepIndex ? (
                  <BreadcrumbLink href={step.href} className="flex items-center space-x-1">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                      <SafeIcon name="Check" className="h-3 w-3 text-secondary-foreground" />
                    </div>
                    <span>{step.label}</span>
                  </BreadcrumbLink>
                ) : index === currentStepIndex ? (
                  <BreadcrumbPage className="flex items-center space-x-1">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                      {index + 1}
                    </div>
                    <span>{step.label}</span>
                  </BreadcrumbPage>
                ) : (
                  <span className="flex items-center space-x-1 text-muted-foreground">
                    <div className="w-6 h-6 rounded-full border-2 border-muted-foreground flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </div>
                    <span>{step.label}</span>
                  </span>
                )}
              </BreadcrumbItem>
            </div>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  )
}
