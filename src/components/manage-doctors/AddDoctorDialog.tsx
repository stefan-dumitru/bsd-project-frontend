
import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.tsx'
import { Input } from '@/components/ui/input.tsx'
import { Label } from '@/components/ui/label.tsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { DoctorManagementItemModel } from '@/data/doctor'

interface AddDoctorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddDoctor: (doctor: Omit<DoctorManagementItemModel, 'id' | 'workingHoursLink'>) => void
}

const SPECIALTIES = [
  'Dentist',
  'Dermatologist',
  'General Practitioner',
  'Cardiologist',
  'Pediatrician',
  'Orthopedist',
  'Neurologist',
  'Ophthalmologist',
]

export default function AddDoctorDialog({
  open,
  onOpenChange,
  onAddDoctor,
}: AddDoctorDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    email: '',
    status: 'Active' as 'Active' | 'On Leave',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Doctor name is required'
    }

    if (!formData.specialty) {
      newErrors.specialty = 'Specialty is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validateForm()) {
      onAddDoctor({
        name: formData.name,
        specialty: formData.specialty,
        email: formData.email,
        status: formData.status,
      })

      // Reset form
      setFormData({
        name: '',
        specialty: '',
        email: '',
        status: 'Active',
      })
      setErrors({})
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <SafeIcon name="UserPlus" className="h-5 w-5 text-primary" />
            <span>Add New Doctor</span>
          </DialogTitle>
          <DialogDescription>
            Fill in the doctor's information to add them to the system.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Doctor Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground font-medium">
              Full Name
            </Label>
            <Input
              id="name"
              placeholder="e.g., Dr. John Smith"
              value={formData.name}
              onChange={(e: { target: { value: string } }) => handleInputChange('name', e.target.value)}
              className={errors.name ? 'border-destructive' : ''}
            />
            {errors.name && (
              <p className="text-sm text-destructive flex items-center space-x-1">
                <SafeIcon name="AlertCircle" className="h-3 w-3" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          {/* Specialty */}
          <div className="space-y-2">
            <Label htmlFor="specialty" className="text-foreground font-medium">
              Specialty
            </Label>
            <Select value={formData.specialty} onValueChange={(value: string) => handleInputChange('specialty', value)}>
              <SelectTrigger id="specialty" className={errors.specialty ? 'border-destructive' : ''}>
                <SelectValue placeholder="Select a specialty" />
              </SelectTrigger>
              <SelectContent>
                {SPECIALTIES.map((specialty) => (
                  <SelectItem key={specialty} value={specialty}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.specialty && (
              <p className="text-sm text-destructive flex items-center space-x-1">
                <SafeIcon name="AlertCircle" className="h-3 w-3" />
                <span>{errors.specialty}</span>
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground font-medium">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="doctor@clinic.com"
              value={formData.email}
              onChange={(e: { target: { value: string } }) => handleInputChange('email', e.target.value)}
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email && (
              <p className="text-sm text-destructive flex items-center space-x-1">
                <SafeIcon name="AlertCircle" className="h-3 w-3" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status" className="text-foreground font-medium">
              Initial Status
            </Label>
            <Select value={formData.status} onValueChange={(value: any) => handleInputChange('status', value)}>
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="On Leave">On Leave</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="flex items-center space-x-2">
            <SafeIcon name="Plus" className="h-4 w-4" />
            <span>Add Doctor</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
