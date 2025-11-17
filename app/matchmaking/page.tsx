import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { Users, MessageSquare, Bookmark, ExternalLink } from 'lucide-react'
import Link from 'next/link'

async function getMatches() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return []

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { profile: true },
  })

  if (!user?.profile) return []

  // Get all other approved profiles
  const otherProfiles = await prisma.profile.findMany({
    where: {
      id: { not: user.profile.id },
      isApproved: true,
      isBlocked: false,
    },
    include: { user: true },
    take: 10,
  })

  // Simple matching logic (placeholder for AI)
  // In production, this would call an AI service
  const matches = otherProfiles.map((profile) => ({
    id: profile.id,
    businessName: profile.businessName,
    industry: profile.industry,
    city: profile.city,
    about: profile.about,
    whatLookingFor: profile.whatLookingFor,
    whatBusinessOffers: profile.whatBusinessOffers,
    relevanceScore: Math.random() * 0.5 + 0.5, // Placeholder score
    reason: `Potential collaboration in ${profile.industry}`,
    userId: profile.userId,
  }))

  return matches.sort((a, b) => b.relevanceScore - a.relevanceScore)
}

export default async function MatchmakingPage() {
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

  const matches = await getMatches()

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">
            Business Matchmaking
          </h1>
          <p className="text-gray-600">
            Discover businesses that align with your goals and needs
          </p>
        </div>

        {matches.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No matches found at the moment.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {matches.map((match) => (
              <Card key={match.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-heading font-semibold text-text-base mb-1">
                        {match.businessName}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{match.industry}</p>
                      {match.city && (
                        <p className="text-xs text-gray-500">{match.city}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="inline-flex items-center px-2 py-1 bg-accent-orange/10 text-accent-orange rounded-full text-xs font-medium">
                        {Math.round(match.relevanceScore * 100)}% match
                      </div>
                    </div>
                  </div>

                  {match.about && (
                    <p className="text-sm text-gray-700 mb-3 line-clamp-2">{match.about}</p>
                  )}

                  {match.reason && (
                    <div className="bg-blue-50 p-3 rounded-lg mb-4">
                      <p className="text-sm text-blue-900">
                        <strong>Why this match:</strong> {match.reason}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <Link href={`/messages?userId=${match.userId}`}>
                      <Button size="sm">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Message
                      </Button>
                    </Link>
                    <Link href={`/profile/${match.id}`}>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Profile
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm">
                      <Bookmark className="w-4 h-4 mr-2" />
                      Bookmark
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}

