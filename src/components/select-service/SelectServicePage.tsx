
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import ServiceCard from '@/components/select-service/ServiceCard.tsx'
import ServiceCategoryFilter from '@/components/select-service/ServiceCategoryFilter.tsx'
import type { ServiceModel } from '@/data/service'
import { mockServices } from '@/data/service'

type ServiceCategory = 'All' | 'Dental' | 'Dermatology' | 'Beauty' | 'General'

export default function SelectServicePage() {
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All')

  // Filter services by category
  const filteredServices = selectedCategory === 'All' 
    ? mockServices 
    : mockServices.filter(service => service.category === selectedCategory)

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId)
  }

  const handleNext = () => {
    if (selectedService) {
      if (typeof window !== 'undefined') {
        window.location.href = `./select-doctor.html?serviceId=${selectedService}`
      }
    }
  }

  const handleBack = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './patient-dashboard.html'
    }
  }

  return (
    <div className="min-h-[calc(100vh-128px)] bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header Section */}
        <div className="mb-8 md:mb-12">
          <div className="flex items-center space-x-3 mb-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
              <SafeIcon name="Stethoscope" className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Select a Service
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Choose the medical service you need. Browse through our available services and select the one that best fits your requirements.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <ServiceCategoryFilter 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isSelected={selectedService === service.id}
              onSelect={handleServiceSelect}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredServices.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <SafeIcon name="Search" className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No services found
            </h3>
            <p className="text-muted-foreground text-center max-w-md">
              There are no services available in the selected category. Please try another category.
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex flex-col-reverse md:flex-row gap-4 justify-between items-center pt-8 border-t border-border">
          <Button
            variant="outline"
            size="lg"
            onClick={handleBack}
            className="w-full md:w-auto"
          >
            <SafeIcon name="ChevronLeft" className="mr-2 h-5 w-5" />
            Back to Dashboard
          </Button>

          <div className="text-sm text-muted-foreground">
            {selectedService ? (
              <span className="flex items-center space-x-2">
                <SafeIcon name="CheckCircle" className="h-4 w-4 text-secondary" />
                <span>Service selected</span>
              </span>
            ) : (
              <span>Please select a service to continue</span>
            )}
          </div>

          <Button
            size="lg"
            onClick={handleNext}
            disabled={!selectedService}
            className="w-full md:w-auto"
          >
            Next: Select Doctor
            <SafeIcon name="ChevronRight" className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
