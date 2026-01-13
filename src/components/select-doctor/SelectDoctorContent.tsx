
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import DoctorCard from '@/components/select-doctor/DoctorCard'
import BreadcrumbNav from '@/components/select-doctor/BreadcrumbNav'
import { mockDoctorSummaries } from '@/data/doctor'
import { mockServices } from '@/data/service'

export default function SelectDoctorContent() {
  // Mock selected service (would come from previous step in real app)
  const selectedService = mockServices[1] // Dental Hygiene & Polish
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null)

  const handleNext = () => {
    if (selectedDoctorId && typeof window !== 'undefined') {
      // In a real app, this would pass the selected doctor to the next step
      window.location.href = './select-time-slot.html'
    }
  }

  const handleBack = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './select-service.html'
    }
  }

  const handleCancel = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './patient-dashboard.html'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb Navigation */}
        <BreadcrumbNav currentStep="doctor" />

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Select a Doctor
          </h1>
          <p className="text-muted-foreground">
            Choose from our available doctors for{' '}
            <span className="font-semibold text-foreground">{selectedService.name}</span>
          </p>
        </div>

        {/* Service Context Card */}
        <div className="medical-card mb-8 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <SafeIcon name={selectedService.iconName} className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{selectedService.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedService.durationMinutes} minutes • {selectedService.price}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleBack}
              className="flex items-center space-x-2"
            >
              <SafeIcon name="Edit" className="h-4 w-4" />
              <span>Change Service</span>
            </Button>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockDoctorSummaries.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                isSelected={selectedDoctorId === doctor.id}
                onSelect={() => setSelectedDoctorId(doctor.id)}
              />
            ))}
          </div>
        </div>

        {/* Empty State (if needed) */}
        {mockDoctorSummaries.length === 0 && (
          <div className="medical-card text-center py-12">
            <SafeIcon name="Users" className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No doctors available
            </h3>
            <p className="text-muted-foreground mb-6">
              Please select a different service or try again later.
            </p>
            <Button variant="outline" onClick={handleBack}>
              Back to Services
            </Button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between mt-12 pt-8 border-t border-border">
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center space-x-2"
            >
              <SafeIcon name="ChevronLeft" className="h-4 w-4" />
              <span>Back</span>
            </Button>
            <Button
              variant="outline"
              onClick={handleCancel}
              className="flex items-center space-x-2"
            >
              <SafeIcon name="X" className="h-4 w-4" />
              <span>Cancel</span>
            </Button>
          </div>

          <Button
            onClick={handleNext}
            disabled={!selectedDoctorId}
            className="flex items-center space-x-2"
          >
            <span>Next: Select Time Slot</span>
            <SafeIcon name="ChevronRight" className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
