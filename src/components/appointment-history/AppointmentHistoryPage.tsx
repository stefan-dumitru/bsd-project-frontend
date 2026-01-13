
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { mockPatientAppointments } from '@/data/appointment'
import { AppointmentStatus } from '@/data/appointment'
import type { AppointmentListItemModel } from '@/data/appointment'
import AppointmentHistoryCard from './AppointmentHistoryCard'
import AppointmentHistoryEmpty from './AppointmentHistoryEmpty'

type FilterStatus = 'All' | 'Upcoming' | 'Completed' | 'Cancelled'

export default function AppointmentHistoryPage() {
  const [selectedFilter, setSelectedFilter] = useState<FilterStatus>('All')

  // Filter appointments based on selected status
  const getFilteredAppointments = (): AppointmentListItemModel[] => {
    if (selectedFilter === 'All') {
      return mockPatientAppointments
    }

    return mockPatientAppointments.filter((apt) => {
      if (selectedFilter === 'Upcoming') {
        return apt.status === AppointmentStatus.Scheduled
      }
      if (selectedFilter === 'Completed') {
        return apt.status === AppointmentStatus.Completed
      }
      if (selectedFilter === 'Cancelled') {
        return apt.status === AppointmentStatus.Cancelled
      }
      return true
    })
  }

  const filteredAppointments = getFilteredAppointments()

  // Sort appointments by date (newest first)
  const sortedAppointments = [...filteredAppointments].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.timeStart}`)
    const dateB = new Date(`${b.date}T${b.timeStart}`)
    return dateB.getTime() - dateA.getTime()
  })

  const filterOptions: FilterStatus[] = ['All', 'Upcoming', 'Completed', 'Cancelled']

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Appointment History</h1>
              <p className="text-muted-foreground">
                View and manage all your past and upcoming appointments
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.location.href = './patient-dashboard.html'
                }
              }}
              className="flex items-center space-x-2"
            >
              <SafeIcon name="ArrowLeft" className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((filter) => (
              <Button
                key={filter}
                variant={selectedFilter === filter ? 'default' : 'outline'}
                onClick={() => setSelectedFilter(filter)}
                className="transition-all"
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        {/* Appointments List */}
        <div className="space-y-4">
          {sortedAppointments.length > 0 ? (
            sortedAppointments.map((appointment) => (
              <AppointmentHistoryCard
                key={appointment.id}
                appointment={appointment}
              />
            ))
          ) : (
            <AppointmentHistoryEmpty filter={selectedFilter} />
          )}
        </div>

        {/* Summary Stats */}
        {sortedAppointments.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="medical-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Appointments</p>
                  <p className="text-2xl font-bold text-foreground">
                    {mockPatientAppointments.length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <SafeIcon name="Calendar" className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>

            <div className="medical-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Upcoming</p>
                  <p className="text-2xl font-bold text-foreground">
                    {mockPatientAppointments.filter(
                      (apt) => apt.status === AppointmentStatus.Scheduled
                    ).length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <SafeIcon name="Clock" className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </div>

            <div className="medical-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Completed</p>
                  <p className="text-2xl font-bold text-foreground">
                    {mockPatientAppointments.filter(
                      (apt) => apt.status === AppointmentStatus.Completed
                    ).length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <SafeIcon name="CheckCircle" className="h-6 w-6 text-accent" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
