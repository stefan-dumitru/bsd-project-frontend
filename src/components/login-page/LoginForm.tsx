
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import { Label } from '@/components/ui/label.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import type { UserRole } from '@/data/user'

type LoginRole = Extract<UserRole, 'Patient' | 'Doctor' | 'Admin'>

interface LoginFormData {
  email: string
  password: string
  role: LoginRole
}

export default function LoginForm() {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    role: 'Patient',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleRoleChange = (role: LoginRole) => {
    setFormData(prev => ({
      ...prev,
      role
    }))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.email.trim()) {
      setError('Email is required')
      return
    }
    if (!formData.password) {
      setError('Password is required')
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      
      // Mock authentication - redirect based on role
      const dashboardMap: Record<LoginRole, string> = {
        'Patient': './patient-dashboard.html',
        'Doctor': './doctor-dashboard.html',
        'Admin': './admin-dashboard.html',
      }

      if (typeof window !== 'undefined') {
        window.location.href = dashboardMap[formData.role]
      }
    }, 1000)
  }

  return (
    <Card className="border-border shadow-card">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl">Welcome Back</CardTitle>
        <CardDescription>
          Sign in to your account to manage your appointments
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Role Selection Tabs */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">I am a</Label>
            <Tabs 
              value={formData.role} 
              onValueChange={(value: string) => handleRoleChange(value as LoginRole)}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-3 bg-muted">
                <TabsTrigger value="Patient" className="text-xs sm:text-sm">
                  <SafeIcon name="User" className="w-4 h-4 mr-1" />
                  <span className="hidden sm:inline">Patient</span>
                  <span className="sm:hidden">Patient</span>
                </TabsTrigger>
                <TabsTrigger value="Doctor" className="text-xs sm:text-sm">
                  <SafeIcon name="Stethoscope" className="w-4 h-4 mr-1" />
                  <span className="hidden sm:inline">Doctor</span>
                  <span className="sm:hidden">Doctor</span>
                </TabsTrigger>
                <TabsTrigger value="Admin" className="text-xs sm:text-sm">
                  <SafeIcon name="Shield" className="w-4 h-4 mr-1" />
                  <span className="hidden sm:inline">Admin</span>
                  <span className="sm:hidden">Admin</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email Address
            </Label>
            <div className="relative">
              <SafeIcon 
                name="Mail" 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" 
              />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleInputChange}
                className="pl-10 focus-ring"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium">
              Password
            </Label>
            <div className="relative">
              <SafeIcon 
                name="Lock" 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" 
              />
              <Input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                className="pl-10 pr-10 focus-ring"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                disabled={isLoading}
              >
                <SafeIcon 
                  name={showPassword ? 'EyeOff' : 'Eye'} 
                  className="w-4 h-4" 
                />
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 rounded-md bg-destructive/10 border border-destructive/20">
              <p className="text-sm text-destructive flex items-center">
                <SafeIcon name="AlertCircle" className="w-4 h-4 mr-2" />
                {error}
              </p>
            </div>
          )}

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded border-border focus-ring"
                disabled={isLoading}
              />
              <span className="text-muted-foreground">Remember me</span>
            </label>
            <a 
              href="./forgot-password.html"
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <Button 
            type="submit" 
            className="w-full h-10 text-base font-semibold"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <SafeIcon name="Loader2" className="w-4 h-4 mr-2 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <SafeIcon name="LogIn" className="w-4 h-4 mr-2" />
                Sign In
              </>
            )}
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="px-2 bg-card text-muted-foreground">Or</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <a 
                href="./registration-page.html"
                className="text-primary hover:text-primary/80 font-semibold transition-colors"
              >
                Sign up here
              </a>
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
