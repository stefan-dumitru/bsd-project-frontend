
'use client'

import { useState, type SetStateAction } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import { Label } from '@/components/ui/label.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Alert, AlertDescription } from '@/components/ui/alert.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { toast } from 'sonner'

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('')
  const [formState, setFormState] = useState<FormState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // Validate email
    if (!email.trim()) {
      setErrorMessage('Please enter your email address')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setErrorMessage('Please enter a valid email address')
      return
    }

    setFormState('loading')
    setErrorMessage('')

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      
      // Mock success response
      setFormState('success')
      toast.success('Password reset instructions sent to your email')
      
      // Reset form after 2 seconds
      setTimeout(() => {
        setEmail('')
        setFormState('idle')
      }, 2000)
    } catch (error) {
      setFormState('error')
      setErrorMessage('Failed to send reset instructions. Please try again.')
      toast.error('An error occurred. Please try again.')
    }
  }

  return (
    <div className="w-full max-w-md">
      <Card className="border-border shadow-card">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center mb-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
              <SafeIcon name="Lock" className="h-6 w-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Reset Your Password</CardTitle>
          <CardDescription>
            Enter your email address and we'll send you instructions to reset your password.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {formState === 'success' ? (
            <div className="space-y-4">
              <Alert className="border-secondary/20 bg-secondary/5">
                <SafeIcon name="CheckCircle" className="h-4 w-4 text-secondary" />
                <AlertDescription className="text-secondary ml-2">
                  Check your email for password reset instructions. The link will expire in 24 hours.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground text-center">
                  Didn't receive the email? Check your spam folder or try again.
                </p>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setFormState('idle')
                    setEmail('')
                  }}
                >
                  Send Another Email
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e: { target: { value: SetStateAction<string> } }) => {
                    setEmail(e.target.value)
                    setErrorMessage('')
                  }}
                  disabled={formState === 'loading'}
                  className="h-10 border-border focus-ring"
                  autoComplete="email"
                />
                {errorMessage && (
                  <p className="text-sm text-destructive mt-1">{errorMessage}</p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                disabled={formState === 'loading'}
              >
                {formState === 'loading' ? (
                  <>
                    <SafeIcon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <SafeIcon name="Mail" className="mr-2 h-4 w-4" />
                    Send Reset Instructions
                  </>
                )}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-10 border-border"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.location.href = './login-page.html'
                    }
                  }}
                >
                  <SafeIcon name="ArrowLeft" className="mr-2 h-4 w-4" />
                  Back to Login
                </Button>
              </div>
            </form>
          )}

          {/* Help Text */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              Having trouble? Contact our support team at{' '}
              <a href="mailto:support@medibook.com" className="text-primary hover:underline">
                support@medibook.com
              </a>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Additional Info */}
      <div className="mt-6 text-center">
        <p className="text-sm text-muted-foreground">
          Remember your password?{' '}
          <a
            href="./login-page.html"
            className="text-primary font-medium hover:underline"
          >
            Sign In
          </a>
        </p>
      </div>
    </div>
  )
}
