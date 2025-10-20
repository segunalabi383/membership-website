import { CheckCircle, Lock, Video, Download, Users, BarChart3, Zap } from 'lucide-react'

const features = [
  {
    icon: Lock,
    title: 'Content Gating',
    description: 'Protect your premium content with tier-based access controls. Gate videos, downloads, and courses by membership level.',
  },
  {
    icon: Video,
    title: 'Video Streaming',
    description: 'Host and stream videos securely with built-in player. Support for Vimeo, YouTube, and custom video hosting.',
  },
  {
    icon: Download,
    title: 'Digital Downloads',
    description: 'Sell and distribute digital products with secure download links and usage tracking.',
  },
  {
    icon: Users,
    title: 'Member Management',
    description: 'Comprehensive member dashboard with billing, subscription management, and account controls.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reports',
    description: 'Track member engagement, revenue metrics, and content performance with detailed analytics.',
  },
  {
    icon: Zap,
    title: 'Automated Workflows',
    description: 'Set up automated email sequences, drip content, and member onboarding workflows.',
  },
]

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything you need to grow your membership
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From content creation to member management, we provide all the tools you need to build and scale your membership business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-primary-100 rounded-lg mr-4">
                  <feature.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
              </div>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
