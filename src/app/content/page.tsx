import { ContentGate } from '@/components/content/content-gate'
import { Card } from '@/components/ui/card'
import { Play, Download, FileText } from 'lucide-react'

export default function ContentPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Content Library</h1>
          <p className="text-gray-600 mt-2">Access your exclusive content based on your membership tier.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Free Content */}
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <FileText className="h-8 w-8 text-gray-600 mr-3" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Getting Started Guide</h3>
                <p className="text-sm text-gray-600">FREE</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              Learn the basics of our platform and how to get the most out of your membership.
            </p>
            <button className="w-full bg-gray-900 text-white py-2 px-4 rounded-md hover:bg-gray-800">
              Read Now
            </button>
          </Card>

          {/* Pro Content */}
          <ContentGate requiredTier="PRO">
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <Play className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Advanced Tutorials</h3>
                  <p className="text-sm text-blue-600">PRO</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                In-depth video tutorials covering advanced features and techniques.
              </p>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
                Watch Now
              </button>
            </Card>
          </ContentGate>

          {/* Premium Content */}
          <ContentGate requiredTier="PREMIUM">
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <Download className="h-8 w-8 text-purple-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Premium Resources</h3>
                  <p className="text-sm text-purple-600">PREMIUM</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Exclusive downloadable resources, templates, and tools for premium members.
              </p>
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700">
                Download
              </button>
            </Card>
          </ContentGate>

          {/* Another Pro Content */}
          <ContentGate requiredTier="PRO">
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <Play className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Live Q&A Sessions</h3>
                  <p className="text-sm text-blue-600">PRO</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Join our weekly live Q&A sessions with industry experts.
              </p>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
                Join Session
              </button>
            </Card>
          </ContentGate>

          {/* Another Premium Content */}
          <ContentGate requiredTier="PREMIUM">
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <FileText className="h-8 w-8 text-purple-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Masterclass Series</h3>
                  <p className="text-sm text-purple-600">PREMIUM</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Comprehensive masterclass series with step-by-step guides and case studies.
              </p>
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700">
                Start Masterclass
              </button>
            </Card>
          </ContentGate>

          {/* Free Content */}
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <FileText className="h-8 w-8 text-gray-600 mr-3" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Community Guidelines</h3>
                <p className="text-sm text-gray-600">FREE</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              Learn about our community guidelines and best practices for engagement.
            </p>
            <button className="w-full bg-gray-900 text-white py-2 px-4 rounded-md hover:bg-gray-800">
              Read Guidelines
            </button>
          </Card>
        </div>
      </div>
    </div>
  )
}
