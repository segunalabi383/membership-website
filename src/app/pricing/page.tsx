'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CheckCircle, Crown, Star, Loader2 } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

const plans = [
  {
    name: 'Free',
    price: 0,
    description: 'Perfect for getting started',
    features: [
      'Up to 100 members',
      'Basic content gating',
      'Email support',
      'Standard templates',
    ],
    cta: 'Current Plan',
    popular: false,
    tier: 'FREE',
  },
  {
    name: 'Pro',
    price: 2900,
    description: 'For growing communities',
    features: [
      'Up to 1,000 members',
      'Advanced content gating',
      'Video streaming',
      'Digital downloads',
      'Priority support',
      'Custom branding',
      'Analytics dashboard',
    ],
    cta: 'Start Free Trial',
    popular: true,
    tier: 'PRO',
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID,
  },
  {
    name: 'Premium',
    price: 9900,
    description: 'For established businesses',
    features: [
      'Unlimited members',
      'White-label solution',
      'Custom integrations',
      'Advanced analytics',
      'Dedicated support',
      'API access',
      'Custom workflows',
    ],
    cta: 'Start Free Trial',
    popular: false,
    tier: 'PREMIUM',
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID,
  },
]

export default function PricingPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)

  const handleSubscribe = async (plan: typeof plans[0]) => {
    if (!session) {
      router.push('/auth/signin')
      return
    }

    if (plan.price === 0) {
      return // Free plan, no action needed
    }

    setLoading(plan.tier)

    try {
      const response = await fetch('/api/subscriptions/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: plan.stripePriceId,
        }),
      })

      if (response.ok) {
        const { sessionId } = await response.json()
        
        // Redirect to Stripe Checkout
        const stripe = await import('@stripe/stripe-js')
        const stripeInstance = await stripe.loadStripe(
          process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
        )

        if (stripeInstance) {
          await stripeInstance.redirectToCheckout({ sessionId })
        }
      } else {
        const error = await response.json()
        console.error('Subscription creation failed:', error)
      }
    } catch (error) {
      console.error('Error creating subscription:', error)
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Start with a 14-day free trial. No credit card required. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative p-8 ${
                plan.popular
                  ? 'border-primary-500 bg-white shadow-lg scale-105'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-2">
                  {plan.tier !== 'FREE' && <Crown className="h-6 w-6 text-primary-600 mr-2" />}
                  <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                </div>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price === 0 ? 'Free' : formatPrice(plan.price)}
                  </span>
                  {plan.price > 0 && <span className="text-gray-600">/month</span>}
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? 'bg-primary-600 hover:bg-primary-700'
                    : 'bg-gray-900 hover:bg-gray-800'
                }`}
                onClick={() => handleSubscribe(plan)}
                disabled={loading === plan.tier}
              >
                {loading === plan.tier ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  plan.cta
                )}
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-left">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Can I change my plan anytime?
              </h3>
              <p className="text-gray-600">
                Yes, you can upgrade or downgrade your plan at any time. Changes will be prorated automatically.
              </p>
            </div>
            <div className="text-left">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What happens after my free trial?
              </h3>
              <p className="text-gray-600">
                After your 14-day free trial, you'll be automatically charged for your chosen plan. You can cancel anytime during the trial.
              </p>
            </div>
            <div className="text-left">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Do you offer refunds?
              </h3>
              <p className="text-gray-600">
                We offer a 30-day money-back guarantee for all paid plans. Contact our support team for assistance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
