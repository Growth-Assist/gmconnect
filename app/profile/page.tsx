import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Building2, Globe, MapPin, Edit } from 'lucide-react'

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)
  if (!session) {
    redirect('/auth/signin')
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { profile: true },
  })

  if (!user?.profile) {
    redirect('/profile/setup')
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-heading font-bold text-text-base">My Profile</h1>
          <Link href="/profile/edit">
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </Link>
        </div>

        {/* Business Card View */}
        <Card className="bg-gradient-to-br from-primary-dark to-primary-dark-secondary text-white">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              {user.profile.logo && (
                <img
                  src={user.profile.logo}
                  alt={user.profile.businessName}
                  className="w-20 h-20 rounded-lg object-cover"
                />
              )}
              <div className="flex-1">
                <h2 className="text-2xl font-heading font-bold mb-2">{user.profile.businessName}</h2>
                <p className="text-gray-300 mb-1">{user.profile.industry}</p>
                {user.profile.city && (
                  <p className="text-gray-400 text-sm flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{user.profile.city}</span>
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <Card>
          <CardHeader>
            <CardTitle>Business Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {user.profile.website && (
              <div className="flex items-start space-x-3">
                <Globe className="w-5 h-5 text-accent-orange mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Website</p>
                  <a
                    href={user.profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-orange hover:underline"
                  >
                    {user.profile.website}
                  </a>
                </div>
              </div>
            )}

            {user.profile.about && (
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">About</p>
                <p className="text-text-base">{user.profile.about}</p>
              </div>
            )}

            {user.profile.idealCustomerProfile && (
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Ideal Customer Profile</p>
                <p className="text-text-base">{user.profile.idealCustomerProfile}</p>
              </div>
            )}

            {user.profile.whatBusinessOffers && (
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">What We Offer</p>
                <p className="text-text-base">{user.profile.whatBusinessOffers}</p>
              </div>
            )}

            {user.profile.whatLookingFor && (
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">What We're Looking For</p>
                <p className="text-text-base">{user.profile.whatLookingFor}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

