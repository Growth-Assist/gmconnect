import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { Building2, Globe, MapPin, MessageSquare } from 'lucide-react'
import Link from 'next/link'

async function getProfile(profileId: string) {
  return await prisma.profile.findUnique({
    where: { id: profileId },
    include: {
      user: true,
    },
  })
}

export default async function PublicProfilePage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) {
    redirect('/auth/signin')
  }

  const profile = await getProfile(params.id)

  if (!profile || !profile.isApproved || profile.isBlocked) {
    return (
      <Layout>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-600">Profile not found.</p>
          </CardContent>
        </Card>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Business Card View */}
        <Card className="bg-gradient-to-br from-primary-dark to-primary-dark-secondary text-white">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              {profile.logo && (
                <img
                  src={profile.logo}
                  alt={profile.businessName}
                  className="w-20 h-20 rounded-lg object-cover"
                />
              )}
              <div className="flex-1">
                <h1 className="text-3xl font-heading font-bold mb-2">{profile.businessName}</h1>
                <p className="text-gray-300 mb-1">{profile.industry}</p>
                {profile.city && (
                  <p className="text-gray-400 text-sm flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{profile.city}</span>
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <Card>
          <CardContent className="p-6 space-y-4">
            {profile.website && (
              <div className="flex items-start space-x-3">
                <Globe className="w-5 h-5 text-accent-orange mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Website</p>
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-orange hover:underline"
                  >
                    {profile.website}
                  </a>
                </div>
              </div>
            )}

            {profile.about && (
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">About</p>
                <p className="text-text-base">{profile.about}</p>
              </div>
            )}

            {profile.idealCustomerProfile && (
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Ideal Customer Profile</p>
                <p className="text-text-base">{profile.idealCustomerProfile}</p>
              </div>
            )}

            {profile.whatBusinessOffers && (
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">What We Offer</p>
                <p className="text-text-base">{profile.whatBusinessOffers}</p>
              </div>
            )}

            {profile.whatLookingFor && (
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">What We're Looking For</p>
                <p className="text-text-base">{profile.whatLookingFor}</p>
              </div>
            )}

            <div className="pt-4 border-t">
              <Link href={`/messages?userId=${profile.userId}`}>
                <Button className="w-full">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

