
import { Button } from '@/components/ui/button.tsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.tsx'
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import DoctorActionMenu from '@/components/manage-doctors/DoctorActionMenu'
import type { DoctorManagementItemModel } from '@/data/doctor'

interface DoctorListTableProps {
  doctors: DoctorManagementItemModel[]
  onDelete: (doctorId: string) => void
}

export default function DoctorListTable({ doctors, onDelete }: DoctorListTableProps) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Name</TableHead>
            <TableHead className="font-semibold">Specialty</TableHead>
            <TableHead className="font-semibold">Email</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="text-right font-semibold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {doctors.map((doctor) => (
            <TableRow key={doctor.id} className="hover:bg-muted/30 transition-colors">
              <TableCell className="font-medium text-foreground">
                {doctor.name}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {doctor.specialty}
              </TableCell>
              <TableCell className="text-muted-foreground">
                <a
                  href={`mailto:${doctor.email}`}
                  className="text-primary hover:underline"
                >
                  {doctor.email}
                </a>
              </TableCell>
              <TableCell>
                <Badge
                  variant={doctor.status === 'Active' ? 'default' : 'secondary'}
                  className={
                    doctor.status === 'Active'
                      ? 'bg-secondary/20 text-secondary border-secondary/30'
                      : 'bg-accent/20 text-accent border-accent/30'
                  }
                >
                  {doctor.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <DoctorActionMenu
                  doctor={doctor}
                  onDelete={onDelete}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
