
'use client'

import { useState, useMemo, useEffect, type SetStateAction } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import DoctorListTable from '@/components/manage-doctors/DoctorListTable'
import DoctorListCard from '@/components/manage-doctors/DoctorListCard'
import AddDoctorDialog from '@/components/manage-doctors/AddDoctorDialog'
import { mockManagedDoctors } from '@/data/doctor'
import type { DoctorManagementItemModel } from '@/data/doctor'

export default function ManageDoctorsPage() {
  const [doctors, setDoctors] = useState<DoctorManagementItemModel[]>(mockManagedDoctors)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'On Leave'>('All')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Handle window resize for responsive view
  const handleResize = () => {
    if (typeof window !== 'undefined') {
      setIsMobile(window.innerWidth < 768)
    }
  }

// Initialize mobile state on mount
  useEffect(() => {
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Filter doctors based on search and status
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.email.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus =
        statusFilter === 'All' || doctor.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [doctors, searchQuery, statusFilter])

  const handleAddDoctor = (newDoctor: Omit<DoctorManagementItemModel, 'id' | 'workingHoursLink'>) => {
    const doctorWithId: DoctorManagementItemModel = {
      ...newDoctor,
      id: `D${String(doctors.length + 1).padStart(3, '0')}`,
      workingHoursLink: `/admin/doctors/${`D${String(doctors.length + 1).padStart(3, '0')}`}/schedules`,
    }
    setDoctors([...doctors, doctorWithId])
    setIsAddDialogOpen(false)
  }

  const handleDeleteDoctor = (doctorId: string) => {
    setDoctors(doctors.filter((d) => d.id !== doctorId))
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Manage Doctors</h1>
            <p className="text-muted-foreground mt-2">
              Oversee doctor profiles, specialties, and permissions
            </p>
          </div>
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="flex items-center space-x-2 w-full md:w-auto"
          >
            <SafeIcon name="Plus" className="h-4 w-4" />
            <span>Add New Doctor</span>
          </Button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-card rounded-lg border border-border p-4 mb-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1">
            <div className="relative">
              <SafeIcon
                name="Search"
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground"
              />
              <Input
                placeholder="Search by name, specialty, or email..."
                value={searchQuery}
                onChange={(e: { target: { value: SetStateAction<string> } }) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={(value: any) => setStatusFilter(value)}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="On Leave">On Leave</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results Count */}
        <div className="text-sm text-muted-foreground">
          Showing {filteredDoctors.length} of {doctors.length} doctors
        </div>
      </div>

      {/* Doctors List */}
      {filteredDoctors.length > 0 ? (
        <>
          {/* Desktop View - Table */}
          <div className="hidden md:block">
            <DoctorListTable
              doctors={filteredDoctors}
              onDelete={handleDeleteDoctor}
            />
          </div>

          {/* Mobile View - Cards */}
          <div className="md:hidden space-y-4">
            {filteredDoctors.map((doctor) => (
              <DoctorListCard
                key={doctor.id}
                doctor={doctor}
                onDelete={handleDeleteDoctor}
              />
            ))}
          </div>
        </>
      ) : (
        /* Empty State */
        <div className="bg-card rounded-lg border border-border p-12 text-center">
          <SafeIcon
            name="Users"
            className="h-12 w-12 text-muted-foreground mx-auto mb-4"
          />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No doctors found
          </h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery || statusFilter !== 'All'
              ? 'Try adjusting your search or filter criteria'
              : 'Start by adding your first doctor to the system'}
          </p>
          {!searchQuery && statusFilter === 'All' && (
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <SafeIcon name="Plus" className="mr-2 h-4 w-4" />
              Add First Doctor
            </Button>
          )}
        </div>
      )}

      {/* Add Doctor Dialog */}
      <AddDoctorDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddDoctor={handleAddDoctor}
      />

      {/* Back Button */}
      <div className="mt-8 flex justify-start">
        <Button
          variant="outline"
          onClick={() => {
            if (typeof window !== 'undefined') {
              window.location.href = './admin-dashboard.html'
            }
          }}
          className="flex items-center space-x-2"
        >
          <SafeIcon name="ArrowLeft" className="h-4 w-4" />
          <span>Back to Admin Dashboard</span>
        </Button>
      </div>
    </div>
  )
}
