
'use client'

import { useState } from 'react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar.tsx'
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon.tsx'

interface AppSidebarLayoutProps {
  headerHeight?: string
  children: React.ReactNode
}

export default function AppSidebarLayout({
  headerHeight = '64px',
  children,
}: AppSidebarLayoutProps) {
  const [isOpen, setIsOpen] = useState(true)

  // Determine current role and navigation items
  const getNavItems = () => {
    // Default to admin navigation
    return [
      {
        label: 'Dashboard',
        href: './admin-dashboard.html',
        icon: 'LayoutDashboard',
      },
      {
        label: 'Manage Users',
        href: './manage-users.html',
        icon: 'Users',
      },
      {
        label: 'Manage Doctors',
        href: './manage-doctors.html',
        icon: 'UserCog',
      },
      {
        label: 'Manage Services',
        href: './manage-services.html',
        icon: 'Boxes',
      },
      {
        label: 'Working Hours',
        href: './configure-working-hours.html',
        icon: 'Clock',
      },
    ]
  }

  const navItems = getNavItems()

  return (
    <SidebarProvider>
      <Sidebar className="border-r border-border">
        <SidebarHeader className="border-b border-border p-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
              <SafeIcon name="Calendar" className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">MediBook</span>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Admin Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild>
                      <a href={item.href} className="flex items-center space-x-2">
                        <SafeIcon name={item.icon} className="h-4 w-4" />
                        <span>{item.label}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-border p-4">
          <Button
            variant="outline"
            className="w-full flex items-center justify-center space-x-2"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.location.href = './login-page.html'
              }
            }}
          >
            <SafeIcon name="LogOut" className="h-4 w-4" />
            <span>Log Out</span>
          </Button>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <div className="flex flex-col min-h-[calc(100vh-var(--header-height))]">
          <div className="flex items-center gap-2 border-b border-border px-4 py-2 bg-background/50">
            <SidebarTrigger />
          </div>
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
