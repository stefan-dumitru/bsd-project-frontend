
'use client'

import { useState, useMemo, type SetStateAction } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.tsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import { Badge } from '@/components/ui/badge.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { mockUserList } from '@/data/user'
import type { UserManagementItemModel } from '@/data/user'

export default function ManageUsersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  // Filter and search users
  const filteredUsers = useMemo(() => {
    return mockUserList.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesRole = roleFilter === 'all' || user.role === roleFilter
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [searchQuery, roleFilter, statusFilter])

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Active':
        return 'status-badge-confirmed'
      case 'Inactive':
        return 'status-badge-cancelled'
      case 'Pending':
        return 'status-badge-pending'
      default:
        return 'status-badge-completed'
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Patient':
        return 'bg-blue-100 text-blue-800'
      case 'Doctor':
        return 'bg-green-100 text-green-800'
      case 'Admin':
        return 'bg-purple-100 text-purple-800'
      case 'Assistant':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleEditUser = (userId: string) => {
    if (typeof window !== 'undefined') {
      window.location.href = `./profile-settings-admin.html?userId=${userId}`
    }
  }

  const handleAddUser = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './profile-settings-admin.html?action=create'
    }
  }

  const handleBackToDashboard = () => {
    if (typeof window !== 'undefined') {
      window.location.href = './admin-dashboard.html'
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header Section */}
      <div className="border-b border-border bg-background p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Manage Users</h1>
            <p className="text-muted-foreground mt-1">
              View, edit, and manage all user accounts in the system
            </p>
          </div>
          <Button
            onClick={handleAddUser}
            className="flex items-center space-x-2 bg-primary hover:bg-primary/90"
          >
            <SafeIcon name="Plus" className="h-4 w-4" />
            <span>Add New User</span>
          </Button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="border-b border-border bg-background p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search Input */}
          <div className="relative">
            <SafeIcon
              name="Search"
              className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground"
            />
            <Input
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e: { target: { value: SetStateAction<string> } }) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Role Filter */}
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="Patient">Patient</SelectItem>
              <SelectItem value="Doctor">Doctor</SelectItem>
              <SelectItem value="Admin">Admin</SelectItem>
              <SelectItem value="Assistant">Assistant</SelectItem>
            </SelectContent>
          </Select>

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results Count */}
        <div className="text-sm text-muted-foreground">
          Showing {filteredUsers.length} of {mockUserList.length} users
        </div>
      </div>

      {/* Table Section */}
      <div className="flex-1 overflow-auto p-6">
        {filteredUsers.length > 0 ? (
          <div className="medical-card overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-border hover:bg-transparent">
                  <TableHead className="font-semibold text-foreground">Name</TableHead>
                  <TableHead className="font-semibold text-foreground">Role</TableHead>
                  <TableHead className="font-semibold text-foreground">Email</TableHead>
                  <TableHead className="font-semibold text-foreground">Status</TableHead>
                  <TableHead className="font-semibold text-foreground">Last Activity</TableHead>
                  <TableHead className="text-right font-semibold text-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow
                    key={user.id}
                    className="border-b border-border hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="font-medium text-foreground">{user.name}</TableCell>
                    <TableCell>
                      <Badge className={`${getRoleColor(user.role)} border-0`}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{user.email}</TableCell>
                    <TableCell>
                      <Badge className={`${getStatusBadgeVariant(user.status)} border-0`}>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(user.lastActivity).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditUser(user.id)}
                        className="text-primary hover:text-primary hover:bg-primary/10"
                      >
                        <SafeIcon name="Edit2" className="h-4 w-4" />
                        <span className="ml-1 hidden sm:inline">Edit</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="medical-card flex flex-col items-center justify-center py-12">
            <SafeIcon name="Users" className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No users found</h3>
            <p className="text-muted-foreground text-center max-w-sm">
              Try adjusting your search or filter criteria to find the users you're looking for.
            </p>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="border-t border-border bg-background p-6 flex justify-between">
        <Button
          variant="outline"
          onClick={handleBackToDashboard}
          className="flex items-center space-x-2"
        >
          <SafeIcon name="ArrowLeft" className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Button>
        <div className="text-sm text-muted-foreground">
          Total Users: {mockUserList.length}
        </div>
      </div>
    </div>
  )
}
