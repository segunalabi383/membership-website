'use client'

import { useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Lock, Crown, Star } from 'lucide-react'
import Link from 'next/link'

interface ContentGateProps {
  children: React.ReactNode
  requiredTier: 'FREE' | 'PRO' | 'PREMIUM'
  fallback?: React.ReactNode
}

export function ContentGate({ children, requiredTier, fallback }: ContentGateProps) {
  const { data: session, status } = useSession()
  const [userTier, setUserTier] = useState<string>('FREE')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'authenticated') {
      fetchUserTier()
    } else {
      setIsLoading(false)
    }
  }, [status])

  const fetchUserTier = async () => {
    try {
      const response = await fetch('/api/user/profile')
      if (response.ok) {
        const userData = await response.json()
        setUserTier(userData.membershipTier)
      }
    } catch (error) {
      console.error('Failed to fetch user tier:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getTierLevel = (tier: string) => {
    switch (tier) {
      case 'FREE':
        return 0
      case 'PRO':
        return 1
      case 'PREMIUM':
        return 2
      default:
        return 0
    }
  }

  const hasAccess = getTierLevel(userTier) >= getTierLevel(requiredTier)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!session) {
    return (
      <Card className="p-8 text-center">
        <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Sign in required
        </h3>
        <p className="text-gray-600 mb-6">
          You need to sign in to access this content.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link href="/auth/signin">Sign In</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/auth/signup">Sign Up</Link>
          </Button>
        </div>
      </Card>
    )
  }

  if (!hasAccess) {
    if (fallback) {
      return <>{fallback}</>
    }

    return (
      <Card className="p-8 text-center">
        <div className="flex justify-center mb-4">
          {requiredTier === 'PRO' ? (
            <Crown className="h-12 w-12 text-blue-500" />
          ) : requiredTier === 'PREMIUM' ? (
            <Star className="h-12 w-12 text-purple-500" />
          ) : (
            <Lock className="h-12 w-12 text-gray-400" />
          )}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {requiredTier} membership required
        </h3>
        <p className="text-gray-600 mb-6">
          Upgrade to {requiredTier} to access this premium content.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link href="/pricing">Upgrade Now</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard">View Dashboard</Link>
          </Button>
        </div>
      </Card>
    )
  }

  return <>{children}</>
}
