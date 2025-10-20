import { Button } from '@/components/ui/button'
import { CheckCircle, Crown, Star } from 'lucide-react'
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
    cta: 'Get Started',
    popular: false,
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
    cta: 'Contact Sales',
    popular: false,
  },
]

export function Pricing() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your needs. All plans include a 14-day free trial with no credit card required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-lg border-2 ${
                plan.popular
                  ? 'border-primary-500 bg-white shadow-lg'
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
                  {plan.name === 'Premium' && <Crown className="h-6 w-6 text-yellow-500 mr-2" />}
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
                variant={plan.popular ? 'default' : 'default'}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Need a custom plan? We offer enterprise solutions for large organizations.
          </p>
          <Button variant="outline">Contact Sales</Button>
        </div>
      </div>
    </section>
  )
}
