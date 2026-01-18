'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'

export default function AuthErrorPage() {
  const searchParams = useSearchParams()
  const rawError = searchParams.get('error')

  // Map known NextAuth error codes/messages to something user-friendly
  const message =
    rawError === 'CredentialsSignin'
      ? 'Invalid email or password'
      : rawError === 'AccessDenied'
        ? 'Access denied. Please contact support.'
        : rawError || 'Authentication failed. Please try again.'

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-sm p-8 text-center space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Authentication Error</h1>
        <p className="text-gray-600">{message}</p>
        <div className="flex justify-center gap-3">
          <Button asChild variant="outline">
            <Link href="/auth/login">Back to Login</Link>
          </Button>
          <Button asChild className="bg-purple-600 hover:bg-purple-700">
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
