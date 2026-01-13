
'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog.tsx'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import { Textarea } from '@/components/ui/textarea.tsx'
import { Label } from '@/components/ui/label.tsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { ServiceManagementModel } from '@/data/service'

interface ServiceFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (serviceData: Partial<ServiceManagementModel>) => void
  editingService: ServiceManagementModel | null
}

const ICON_OPTIONS = [
  'Stethoscope',
  'Tooth',
  'Pill',
  'Sparkles',
  'Heart',
  'Activity',
  'Zap',
  'Eye',
  'Ear',
  'Smile',
]

const CATEGORY_OPTIONS = ['General', 'Dental', 'Dermatology', 'Beauty']

export default function ServiceFormModal({
  isOpen,
  onClose,
  onSave,
  editingService,
}: ServiceFormModalProps) {
  const [formData, setFormData] = useState<Partial<ServiceManagementModel>>({
    name: '',
    description: '',
    durationMinutes: 30,
    price: '€0',
    category: 'General',
    iconName: 'Stethoscope',
    imageUrl: '',
    associatedDoctorIds: [] as string[],
  })

  // Initialize form with editing service data
  useEffect(() => {
    if (editingService) {
      setFormData({
        name: editingService.name,
        description: editingService.description,
        durationMinutes: editingService.durationMinutes,
        price: editingService.price,
        category: editingService.category,
        iconName: editingService.iconName,
        imageUrl: editingService.imageUrl,
        associatedDoctorIds: editingService.associatedDoctorIds,
      })
    } else {
      setFormData({
        name: '',
        description: '',
        durationMinutes: 30,
        price: '€0',
        category: 'General',
        iconName: 'Stethoscope',
        imageUrl: '',
        associatedDoctorIds: [],
      })
    }
  }, [editingService, isOpen])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) =>
      ({
        ...prev,
        [name]:
          name === 'durationMinutes' ? parseInt(value as string) || 0 : value,
      } as Partial<ServiceManagementModel>)
    )
  }

  const handleSelectChange = (name: keyof Partial<ServiceManagementModel>, value: any) => {
    setFormData((prev) =>
      ({
        ...prev,
        [name]: value,
      } as Partial<ServiceManagementModel>)
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      alert('Please enter a service name')
      return
    }
    onSave(formData)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editingService ? 'Edit Service' : 'Add New Service'}
          </DialogTitle>
          <DialogDescription>
            {editingService
              ? 'Update the service details below'
              : 'Fill in the details to create a new service'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Service Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground font-semibold">
              Service Name *
            </Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g., General Consultation"
              className="focus-ring"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground font-semibold">
              Description
            </Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe the service..."
              rows={3}
              className="focus-ring"
            />
          </div>

          {/* Category and Icon */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-foreground font-semibold">
                Category
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value: string) =>
                  handleSelectChange('category', value)
                }
              >
                <SelectTrigger id="category" className="focus-ring">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORY_OPTIONS.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="iconName" className="text-foreground font-semibold">
                Icon
              </Label>
              <Select
                value={formData.iconName}
                onValueChange={(value: string) =>
                  handleSelectChange('iconName', value)
                }
              >
                <SelectTrigger id="iconName" className="focus-ring">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ICON_OPTIONS.map((icon) => (
                    <SelectItem key={icon} value={icon}>
                      <div className="flex items-center space-x-2">
                        <SafeIcon name={icon} className="h-4 w-4" />
                        <span>{icon}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Duration and Price */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration" className="text-foreground font-semibold">
                Duration (minutes)
              </Label>
              <Input
                id="duration"
                name="durationMinutes"
                type="number"
                value={formData.durationMinutes}
                onChange={handleInputChange}
                min="5"
                step="5"
                className="focus-ring"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price" className="text-foreground font-semibold">
                Price
              </Label>
              <Input
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="€0"
                className="focus-ring"
              />
            </div>
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <Label htmlFor="imageUrl" className="text-foreground font-semibold">
              Image URL
            </Label>
            <Input
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleInputChange}
              placeholder="https://example.com/image.jpg"
              className="focus-ring"
            />
          </div>

          {/* Form Actions */}
          <DialogFooter className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-primary hover:bg-primary/90"
            >
              {editingService ? 'Update Service' : 'Add Service'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
