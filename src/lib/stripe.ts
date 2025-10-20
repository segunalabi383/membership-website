import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16',
  typescript: true,
})

export const STRIPE_CONFIG = {
  plans: {
    free: {
      name: 'Free',
      price: 0,
      features: [
        'Up to 100 members',
        'Basic content gating',
        'Email support',
        'Standard templates',
      ],
    },
    pro: {
      name: 'Pro',
      price: 2900, // $29.00
      stripePriceId: process.env.STRIPE_PRO_PRICE_ID,
      features: [
        'Up to 1,000 members',
        'Advanced content gating',
        'Video streaming',
        'Digital downloads',
        'Priority support',
        'Custom branding',
        'Analytics dashboard',
      ],
    },
    premium: {
      name: 'Premium',
      price: 9900, // $99.00
      stripePriceId: process.env.STRIPE_PREMIUM_PRICE_ID,
      features: [
        'Unlimited members',
        'White-label solution',
        'Custom integrations',
        'Advanced analytics',
        'Dedicated support',
        'API access',
        'Custom workflows',
      ],
    },
  },
  trialDays: 14,
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET!,
}
