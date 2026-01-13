
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.tsx'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet.tsx'
import SafeIcon from '@/components/common/SafeIcon.tsx'
import NotificationBadge from '@/components/common/NotificationBadge.tsx'

interface CommonHeaderProps {
  role?: 'patient' | 'doctor' | 'admin'
  userName?: string
  notificationCount?: number
}

export default function CommonHeader({ 
  role = 'patient', 
  userName = 'User',
  notificationCount = 0 
}: CommonHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Navigation items based on role
  const getNavItems = () => {
    switch (role) {
      case 'patient':
        return [
          { label: 'Dashboard', href: './patient-dashboard.html' },
          { label: 'Book Appointment', href: './select-service.html' },
          { label: 'My Appointments', href: './appointment-history.html' },
        ]
      case 'doctor':
        return [
          { label: 'Dashboard', href: './doctor-dashboard.html' },
          { label: 'Schedule', href: './doctor-dashboard.html' },
        ]
      case 'admin':
        return [
          { label: 'Dashboard', href: './admin-dashboard.html' },
          { label: 'Users', href: './manage-users.html' },
          { label: 'Doctors', href: './manage-doctors.html' },
          { label: 'Services', href: './manage-services.html' },
        ]
      default:
        return []
    }
  }

  const navItems = getNavItems()

  const getProfileSettingsLink = () => {
    switch (role) {
      case 'patient':
        return './profile-settings-patient.html'
      case 'doctor':
        return './profile-settings-doctor.html'
      case 'admin':
        return './profile-settings-admin.html'
      default:
        return './profile-settings-patient.html'
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <a href="./index.html" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
            <SafeIcon name="Calendar" className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">MediBook</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.location.href = './notifications-settings.html'
              }
            }}
          >
            <SafeIcon name="Bell" className="h-5 w-5" />
            {notificationCount > 0 && (
              <NotificationBadge count={notificationCount} variant="alert" />
            )}
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <SafeIcon name="User" className="h-4 w-4 text-primary" />
                </div>
                <span className="hidden md:inline text-sm font-medium">{userName}</span>
                <SafeIcon name="ChevronDown" className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <a href={getProfileSettingsLink()}>
                  <SafeIcon name="Settings" className="mr-2 h-4 w-4" />
                  Profile Settings
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="./notifications-settings.html">
                  <SafeIcon name="Bell" className="mr-2 h-4 w-4" />
                  Notifications
                </a>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <SafeIcon name="LogOut" className="mr-2 h-4 w-4" />
                Log Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <SafeIcon name="Menu" className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-4 border-t border-border">
                  <a
                    href={getProfileSettingsLink()}
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Profile Settings
                  </a>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
