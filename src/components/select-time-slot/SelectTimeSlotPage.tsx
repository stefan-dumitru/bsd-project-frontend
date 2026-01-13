
'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import CalendarHeader1 from '@/components/select-time-slot/CalendarHeader1.tsx'
import CalendarView from '@/components/select-time-slot/CalendarView'
import TimeSlotGrid from '@/components/select-time-slot/TimeSlotGrid.tsx'
import NavigationButtons from '@/components/select-time-slot/NavigationButtons'
import { mockDoctorSummaries } from '@/data/doctor'
import { mockServices } from '@/data/service'
import type { TimeSlotModel } from '@/data/appointment'
import { mockTimeSlots } from '@/data/appointment'

export default function SelectTimeSlotPage() {
  // Mock selected doctor and service from previous steps
  const selectedDoctor = mockDoctorSummaries[1] // Dr. Sarah Chen
  const selectedService = mockServices[1] // Dental Hygiene & Polish

  // State management
  const [selectedDate, setSelectedDate] = useState<string>('2025-12-10')
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 11)) // December 2025

  // Generate available dates for the next 30 days
  const getAvailableDates = () => {
    const dates = []
    const startDate = new Date(2025, 11, 1) // December 1, 2025
    for (let i = 0; i < 30; i++) {
      const date = new Date(startDate)
      date.setDate(date.getDate() + i)
      dates.push(date)
    }
    return dates
  }

  const availableDates = getAvailableDates()

  const handleDateSelect = (date: string) => {
    setSelectedDate(date)
    setSelectedTime(null) // Reset time when date changes
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
  }

  const handleProceedToConfirmation = () => {
    if (selectedTime && typeof window !== 'undefined') {
      // Store selection in sessionStorage for next page
      sessionStorage.setItem('selectedDate', selectedDate)
      sessionStorage.setItem('selectedTime', selectedTime)
      window.location.href = './appointment-confirmation.html'
    }
  }

  const handleBack = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './select-doctor.html'
    }
  }

  const handleCancel = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './patient-dashboard.html'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                1
              </div>
              <span className="text-sm font-medium text-muted-foreground">Service</span>
            </div>
            <div className="flex-1 h-1 mx-2 bg-border"></div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                2
              </div>
              <span className="text-sm font-medium text-muted-foreground">Doctor</span>
            </div>
            <div className="flex-1 h-1 mx-2 bg-primary"></div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                3
              </div>
              <span className="text-sm font-medium text-foreground">Time Slot</span>
            </div>
            <div className="flex-1 h-1 mx-2 bg-border"></div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-muted-foreground text-sm font-bold">
                4
              </div>
              <span className="text-sm font-medium text-muted-foreground">Confirm</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Calendar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header with Doctor and Service Info */}
            <CalendarHeader1
              doctor={selectedDoctor}
              service={selectedService}
              selectedDate={selectedDate}
            />

            {/* Calendar View */}
            <CalendarView
              availableDates={availableDates}
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              currentMonth={currentMonth}
              onMonthChange={setCurrentMonth}
            />

            {/* Time Slots Grid */}
            <TimeSlotGrid
              timeSlots={mockTimeSlots}
              selectedTime={selectedTime}
              onTimeSelect={handleTimeSelect}
              serviceDuration={selectedService.durationMinutes}
            />
          </div>

          {/* Right Column - Summary */}
          <div className="lg:col-span-1">
            <div className="medical-card sticky top-24 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Appointment Summary
                </h3>
              </div>

              {/* Service Summary */}
              <div className="space-y-2 pb-4 border-b border-border">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    <SafeIcon name="Stethoscope" className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-muted-foreground">Service</p>
                    <p className="text-sm font-semibold text-foreground">
                      {selectedService.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {selectedService.durationMinutes} minutes
                    </p>
                  </div>
                </div>
              </div>

              {/* Doctor Summary */}
              <div className="space-y-2 pb-4 border-b border-border">
                <div className="flex items-start space-x-3">
                  <img
                    src={selectedDoctor.profileImageUrl}
                    alt={selectedDoctor.name}
                    className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-muted-foreground">Doctor</p>
                    <p className="text-sm font-semibold text-foreground">
                      {selectedDoctor.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {selectedDoctor.specialty}
                    </p>
                  </div>
                </div>
              </div>

              {/* Date & Time Summary */}
              <div className="space-y-2 pb-4 border-b border-border">
                <div className="flex items-start space-x-3">
                  <SafeIcon name="Calendar" className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-muted-foreground">Date</p>
                    <p className="text-sm font-semibold text-foreground">
                      {new Date(selectedDate).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Time Summary */}
              {selectedTime && (
                <div className="space-y-2 pb-4 border-b border-border">
                  <div className="flex items-start space-x-3">
                    <SafeIcon name="Clock" className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-muted-foreground">Time</p>
                      <p className="text-sm font-semibold text-foreground">
                        {selectedTime}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Price */}
              <div className="space-y-2 pb-4 border-b border-border">
                <div className="flex items-start space-x-3">
                  <SafeIcon name="DollarSign" className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-muted-foreground">Price</p>
                    <p className="text-sm font-semibold text-foreground">
                      {selectedService.price}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status */}
              {!selectedTime && (
                <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                  <p className="text-xs text-accent font-medium">
                    Please select a time slot to continue
                  </p>
                </div>
              )}

              {selectedTime && (
                <div className="p-3 bg-secondary/10 border border-secondary/20 rounded-lg">
                  <p className="text-xs text-secondary font-medium">
                    ✓ Time slot selected
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <NavigationButtons
          onBack={handleBack}
          onCancel={handleCancel}
          onNext={handleProceedToConfirmation}
          isNextDisabled={!selectedTime}
          nextLabel="Confirm Appointment"
        />
      </div>
    </div>
  )
}
