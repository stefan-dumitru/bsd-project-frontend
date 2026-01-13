
import CommonHeader from '@/components/common/CommonHeader'
import CommonFooter from '@/components/common/CommonFooter'

interface RoleBasedLayoutProps {
  role: 'patient' | 'doctor' | 'admin'
  userName?: string
  notificationCount?: number
  footerVariant?: 'minimal' | 'standard'
  children: React.ReactNode
}

export default function RoleBasedLayout({
  role,
  userName,
  notificationCount = 0,
  footerVariant = 'minimal',
  children
}: RoleBasedLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <CommonHeader 
        role={role} 
        userName={userName} 
        notificationCount={notificationCount} 
      />
      <main className="flex-1">
        {children}
      </main>
      <CommonFooter variant={footerVariant} />
    </div>
  )
}
