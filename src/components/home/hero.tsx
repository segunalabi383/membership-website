import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Play, Users, Shield, Zap } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Build Your
            <span className="text-primary-600"> Membership</span>
            <br />
            Community
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Create subscription tiers, gate premium content, and grow your community with our all-in-one membership platform. 
            Start your free trial today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8 py-4">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4">
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Users className="h-6 w-6 text-primary-600" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">10,000+</p>
                <p className="text-sm text-gray-600">Active Members</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Shield className="h-6 w-6 text-primary-600" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">99.9%</p>
                <p className="text-sm text-gray-600">Uptime</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Zap className="h-6 w-6 text-primary-600" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">5min</p>
                <p className="text-sm text-gray-600">Setup Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
