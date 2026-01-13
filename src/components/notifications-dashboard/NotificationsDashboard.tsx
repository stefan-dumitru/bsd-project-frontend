
'use client'

import { useState, useMemo, type SetStateAction } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.tsx'
import { Input } from '@/components/ui/input.tsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import NotificationItem from '@/components/notifications-dashboard/NotificationItem'
import NotificationEmpty from '@/components/notifications-dashboard/NotificationEmpty'
import { mockNotifications } from '@/data/notification'
import type { NotificationItemModel } from '@/data/notification'

type NotificationFilter = 'all' | 'unread' | 'read'
type NotificationTypeFilter = 'all' | 'Appointment' | 'System' | 'Billing' | 'Reminder'

export default function NotificationsDashboard() {
  const [filterStatus, setFilterStatus] = useState<NotificationFilter>('all')
  const [filterType, setFilterType] = useState<NotificationTypeFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Filter and sort notifications
  const filteredNotifications = useMemo(() => {
    let filtered = [...mockNotifications]

    // Filter by read status
    if (filterStatus === 'unread') {
      filtered = filtered.filter((n) => !n.isRead)
    } else if (filterStatus === 'read') {
      filtered = filtered.filter((n) => n.isRead)
    }

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter((n) => n.type === filterType)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (n) =>
          n.message.toLowerCase().includes(query) ||
          n.type.toLowerCase().includes(query)
      )
    }

    // Sort by timestamp (newest first)
    return filtered.sort((a, b) => {
      const timeA = new Date(a.timestamp).getTime()
      const timeB = new Date(b.timestamp).getTime()
      return timeB - timeA
    })
  }, [filterStatus, filterType, searchQuery])

  const unreadCount = mockNotifications.filter((n) => !n.isRead).length
  const readCount = mockNotifications.filter((n) => n.isRead).length

  const handleMarkAllAsRead = () => {
    // In a real app, this would update the backend
    console.log('Mark all as read')
  }

  const handleClearAll = () => {
    // In a real app, this would delete all notifications
    console.log('Clear all notifications')
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
              <p className="text-muted-foreground">
                Stay updated with your appointments and system alerts
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAllAsRead}
                className="flex items-center gap-2"
              >
                <SafeIcon name="Check" className="h-4 w-4" />
                Mark All Read
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearAll}
                className="flex items-center gap-2"
              >
                <SafeIcon name="Trash2" className="h-4 w-4" />
                Clear All
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="medical-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Notifications</p>
                  <p className="text-2xl font-bold text-foreground">
                    {mockNotifications.length}
                  </p>
                </div>
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                  <SafeIcon name="Bell" className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>

            <div className="medical-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Unread</p>
                  <p className="text-2xl font-bold text-foreground">{unreadCount}</p>
                </div>
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10">
                  <SafeIcon name="AlertCircle" className="h-6 w-6 text-accent" />
                </div>
              </div>
            </div>

            <div className="medical-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Read</p>
                  <p className="text-2xl font-bold text-foreground">{readCount}</p>
                </div>
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/10">
                  <SafeIcon name="CheckCircle" className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="medical-card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <SafeIcon
                name="Search"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              />
              <Input
                placeholder="Search notifications..."
                value={searchQuery}
                onChange={(e: { target: { value: SetStateAction<string> } }) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Type Filter */}
            <Select value={filterType} onValueChange={(value: string) => setFilterType(value as NotificationTypeFilter)}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Appointment">Appointment</SelectItem>
                <SelectItem value="System">System</SelectItem>
                <SelectItem value="Billing">Billing</SelectItem>
                <SelectItem value="Reminder">Reminder</SelectItem>
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select value={filterStatus} onValueChange={(value: string) => setFilterStatus(value as NotificationFilter)}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Notifications</SelectItem>
                <SelectItem value="unread">Unread Only</SelectItem>
                <SelectItem value="read">Read Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">
                  {filterStatus === 'unread' && 'Unread Notifications'}
                  {filterStatus === 'read' && 'Read Notifications'}
                  {filterStatus === 'all' && 'All Notifications'}
                  <span className="ml-2 text-sm font-normal text-muted-foreground">
                    ({filteredNotifications.length})
                  </span>
                </h2>
              </div>

              {filteredNotifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                />
              ))}
            </>
          ) : (
            <NotificationEmpty
              filterType={filterType}
              filterStatus={filterStatus}
              hasSearch={searchQuery.length > 0}
            />
          )}
        </div>

        {/* Navigation Links */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="./patient-dashboard.html"
              className="medical-card hover:shadow-card transition-shadow cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    Patient Dashboard
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Return to your appointments
                  </p>
                </div>
                <SafeIcon
                  name="ArrowRight"
                  className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"
                />
              </div>
            </a>

            <a
              href="./doctor-dashboard.html"
              className="medical-card hover:shadow-card transition-shadow cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    Doctor Dashboard
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    View your schedule
                  </p>
                </div>
                <SafeIcon
                  name="ArrowRight"
                  className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"
                />
              </div>
            </a>

            <a
              href="./admin-dashboard.html"
              className="medical-card hover:shadow-card transition-shadow cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    Admin Dashboard
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Manage clinic operations
                  </p>
                </div>
                <SafeIcon
                  name="ArrowRight"
                  className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"
                />
              </div>
            </a>
          </div>
        </div>

        {/* Settings Link */}
        <div className="mt-8 text-center">
          <Button
            asChild
            variant="outline"
            className="flex items-center gap-2 mx-auto"
          >
            <a href="./notifications-settings.html">
              <SafeIcon name="Settings" className="h-4 w-4" />
              Manage Notification Preferences
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
