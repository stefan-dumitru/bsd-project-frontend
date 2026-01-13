
import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.tsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { DoctorManagementItemModel } from '@/data/doctor'

interface DoctorActionMenuProps {
  doctor: DoctorManagementItemModel
  onDelete: (doctorId: string) => void
  variant?: 'default' | 'compact'
}

export default function DoctorActionMenu({
  doctor,
  onDelete,
  variant = 'default',
}: DoctorActionMenuProps) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

  const handleDelete = () => {
    onDelete(doctor.id)
    setIsDeleteDialogOpen(false)
  }

  const handleEdit = () => {
    if (typeof window !== 'undefined') {
      window.location.href = `./profile-settings-admin.html?doctorId=${doctor.id}`
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size={variant === 'compact' ? 'sm' : 'icon'}
            className="h-8 w-8"
          >
            <SafeIcon name="MoreVertical" className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={handleEdit} className="cursor-pointer">
            <SafeIcon name="Edit" className="mr-2 h-4 w-4" />
            <span>Edit Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="cursor-pointer">
            <a href={doctor.workingHoursLink}>
              <SafeIcon name="Clock" className="mr-2 h-4 w-4" />
              <span>Manage Schedule</span>
            </a>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setIsDeleteDialogOpen(true)}
            className="text-destructive cursor-pointer focus:text-destructive"
          >
            <SafeIcon name="Trash2" className="mr-2 h-4 w-4" />
            <span>Remove Doctor</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

{/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove Doctor</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove <strong>{doctor.name}</strong> from the system?
              This action cannot be undone. All associated appointments will need to be reassigned.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
