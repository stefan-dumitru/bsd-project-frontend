
'use client'

import { useState, useEffect, type SetStateAction } from 'react'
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
import ServiceTable from '@/components/manage-services/ServiceTable.tsx'
import ServiceCard from '@/components/manage-services/ServiceCard.tsx'
import ServiceFormModal from '@/components/manage-services/ServiceFormModal.tsx'
import type { ServiceManagementModel } from '@/data/service'
import { mockManagedServices } from '@/data/service'

export default function ManageServicesPage() {
  const [services, setServices] = useState<ServiceManagementModel[]>(mockManagedServices)
  const [filteredServices, setFilteredServices] = useState<ServiceManagementModel[]>(mockManagedServices)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingService, setEditingService] = useState<ServiceManagementModel | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  // Check if mobile on mount
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Filter services based on search and category
  useEffect(() => {
    let filtered = services

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (service) =>
          service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter((service) => service.category === categoryFilter)
    }

    setFilteredServices(filtered)
  }, [searchTerm, categoryFilter, services])

  const handleAddService = () => {
    setEditingService(null)
    setIsFormOpen(true)
  }

  const handleEditService = (service: ServiceManagementModel) => {
    setEditingService(service)
    setIsFormOpen(true)
  }

  const handleDeleteService = (serviceId: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      setServices(services.filter((s) => s.id !== serviceId))
    }
  }

  const handleToggleActive = (serviceId: string) => {
    setServices(
      services.map((s) =>
        s.id === serviceId ? { ...s, isActive: !s.isActive } : s
      )
    )
  }

  const handleSaveService = (serviceData: Partial<ServiceManagementModel>) => {
    if (editingService) {
      // Update existing service
      setServices(
        services.map((s) =>
          s.id === editingService.id ? { ...s, ...serviceData } : s
        )
      )
    } else {
      // Add new service
      const newService: ServiceManagementModel = {
        id: `S${Date.now()}`,
        name: serviceData.name || '',
        description: serviceData.description || '',
        durationMinutes: serviceData.durationMinutes || 30,
        price: serviceData.price || '€0',
        category: serviceData.category || 'General',
        iconName: serviceData.iconName || 'Stethoscope',
        imageUrl: serviceData.imageUrl || '',
        associatedDoctorIds: serviceData.associatedDoctorIds || [],
        isActive: true,
      }
      setServices([...services, newService])
    }
    setIsFormOpen(false)
  }

  const categories = ['all', 'General', 'Dental', 'Dermatology', 'Beauty']

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Manage Services</h1>
            <p className="text-muted-foreground mt-2">
              Define and manage all available clinic services
            </p>
          </div>
          <Button
            onClick={handleAddService}
            className="flex items-center space-x-2 bg-primary hover:bg-primary/90"
          >
            <SafeIcon name="Plus" className="h-5 w-5" />
            <span>Add Service</span>
          </Button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="medical-card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1">
            <div className="relative">
              <SafeIcon
                name="Search"
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
              />
              <Input
                placeholder="Search services by name or description..."
                value={searchTerm}
                onChange={(e: { target: { value: SetStateAction<string> } }) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Category Filter */}
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Services Count */}
      <div className="mb-4 text-sm text-muted-foreground">
        Showing {filteredServices.length} of {services.length} services
      </div>

      {/* Services List */}
      {filteredServices.length > 0 ? (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <ServiceTable
              services={filteredServices}
              onEdit={handleEditService}
              onDelete={handleDeleteService}
              onToggleActive={handleToggleActive}
            />
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onEdit={handleEditService}
                onDelete={handleDeleteService}
                onToggleActive={handleToggleActive}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="medical-card text-center py-12">
          <SafeIcon
            name="Package"
            className="h-12 w-12 text-muted-foreground mx-auto mb-4"
          />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No services found
          </h3>
          <p className="text-muted-foreground mb-6">
            {searchTerm || categoryFilter !== 'all'
              ? 'Try adjusting your filters'
              : 'Start by adding your first service'}
          </p>
          {!searchTerm && categoryFilter === 'all' && (
            <Button onClick={handleAddService} variant="outline">
              <SafeIcon name="Plus" className="mr-2 h-4 w-4" />
              Add Service
            </Button>
          )}
        </div>
      )}

      {/* Service Form Modal */}
      <ServiceFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveService}
        editingService={editingService}
      />
    </div>
  )
}
