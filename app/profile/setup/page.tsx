'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Building2, Globe, MapPin, Users, FileText } from 'lucide-react'

export default function ProfileSetupPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    businessName: '',
    industry: '',
    website: '',
    about: '',
    idealCustomerProfile: '',
    whatBusinessOffers: '',
    whatLookingFor: '',
    city: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push('/dashboard')
      } else {
        alert('Failed to create profile. Please try again.')
      }
    } catch (error) {
      alert('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Layout>
      <Card>
        <CardHeader>
          <CardTitle>Complete Your Business Profile</CardTitle>
          <p className="text-gray-600 text-sm mt-2">
            Complete your profile to start connecting with other members
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-text-base mb-2">
                <Building2 className="w-4 h-4" />
                <span>Business Name *</span>
              </label>
              <input
                type="text"
                required
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-orange focus:border-transparent"
                placeholder="Your Business Name"
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-text-base mb-2">
                <Building2 className="w-4 h-4" />
                <span>Industry *</span>
              </label>
              <input
                type="text"
                required
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-orange focus:border-transparent"
                placeholder="e.g., Technology, Manufacturing, Services"
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-text-base mb-2">
                <Globe className="w-4 h-4" />
                <span>Website</span>
              </label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-orange focus:border-transparent"
                placeholder="https://yourwebsite.com"
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-text-base mb-2">
                <MapPin className="w-4 h-4" />
                <span>City</span>
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-orange focus:border-transparent"
                placeholder="Manchester"
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-text-base mb-2">
                <FileText className="w-4 h-4" />
                <span>About Your Business</span>
              </label>
              <textarea
                value={formData.about}
                onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-orange focus:border-transparent"
                placeholder="Tell us about your business..."
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-text-base mb-2">
                <Users className="w-4 h-4" />
                <span>Ideal Customer Profile</span>
              </label>
              <textarea
                value={formData.idealCustomerProfile}
                onChange={(e) => setFormData({ ...formData, idealCustomerProfile: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-orange focus:border-transparent"
                placeholder="Describe your ideal customers..."
              />
            </div>

            <div>
              <label className="text-sm font-medium text-text-base mb-2 block">
                What Your Business Offers
              </label>
              <textarea
                value={formData.whatBusinessOffers}
                onChange={(e) => setFormData({ ...formData, whatBusinessOffers: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-orange focus:border-transparent"
                placeholder="Products, services, expertise..."
              />
            </div>

            <div>
              <label className="text-sm font-medium text-text-base mb-2 block">
                What You're Looking For
              </label>
              <textarea
                value={formData.whatLookingFor}
                onChange={(e) => setFormData({ ...formData, whatLookingFor: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-orange focus:border-transparent"
                placeholder="Suppliers, leads, partners, opportunities..."
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Creating Profile...' : 'Complete Profile'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </Layout>
  )
}

