import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { FeatureTile } from '@/components/FeatureTile'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Users, Briefcase, Gift, FileText, Calendar, TrendingUp } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'

async function getDashboardData() {
  // TEMPORARILY DISABLED FOR TESTING - Allow data fetching without session
  // const session = await getServerSession(authOptions)
  // if (!session?.user?.id) return null

  const [upcomingEvents, opportunities, perks] = await Promise.all([
    prisma.event.findMany({
      where: { isPublished: true, date: { gte: new Date() } },
      orderBy: { date: 'asc' },
      take: 3,
    }),
    prisma.opportunity.findMany({
      where: { status: 'open' },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }),
    prisma.perk.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }),
  ])

  return { upcomingEvents, opportunities, perks }
}

export default async function DashboardPage() {
  // TEMPORARILY DISABLED FOR TESTING - BYPASSING AUTH
  const session = await getServerSession(authOptions)
  // if (!session) {
  //   redirect('/auth/signin')
  // }

  // For testing: fetch user if session exists, otherwise continue without user
  let user = null
  if (session?.user?.id) {
    user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { profile: true },
    })
  }

  // TEMPORARILY DISABLED FOR TESTING
  // if (!user?.profile) {
  //   redirect('/profile/setup')
  // }

  const data = await getDashboardData()

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">
            {user ? `Welcome back, ${user.name || user.email}` : 'Welcome (Testing Mode - No Auth)'}
          </h1>
          <p className="text-gray-600">Discover opportunities and connect with members</p>
        </div>

        {/* Feature Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FeatureTile
            title="Business Matchmaking"
            description="AI-powered matches with compatible businesses"
            icon={Users}
            href="/matchmaking"
            bgColor="bg-blue-50"
          />
          <FeatureTile
            title="Leads & Opportunities"
            description="Browse and apply for business opportunities"
            icon={Briefcase}
            href="/opportunities"
            bgColor="bg-green-50"
          />
          <FeatureTile
            title="Member Perks"
            description="Exclusive discounts and offers from members"
            icon={Gift}
            href="/perks"
            bgColor="bg-purple-50"
          />
          <FeatureTile
            title="Tenders"
            description="View and apply for available tenders"
            icon={FileText}
            href="/tenders"
            bgColor="bg-orange-50"
          />
        </div>

        {/* Upcoming Events */}
        {data && data.upcomingEvents.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-accent-orange" />
                  <span>Upcoming Events</span>
                </CardTitle>
                <Link href="/events" className="text-sm text-accent-orange hover:underline">
                  View all
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.upcomingEvents.map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    className="block p-3 rounded-lg hover:bg-background-light transition-colors"
                  >
                    <h4 className="font-semibold text-text-base">{event.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{event.location}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(event.date).toLocaleDateString('en-GB', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Skill Boost Preview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-accent-orange" />
                <span>Skill Boost Micro-Courses</span>
              </CardTitle>
              <Link href="/courses" className="text-sm text-accent-orange hover:underline">
                View all
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Enhance your business skills with our curated micro-courses
            </p>
            <Link href="/courses">
              <button className="text-accent-orange font-medium hover:underline">
                Explore courses →
              </button>
            </Link>
          </CardContent>
        </Card>

        {/* Local Pulse Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Local Pulse</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-primary-dark">1,247</p>
                <p className="text-sm text-gray-600">Active Members</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-primary-dark">89</p>
                <p className="text-sm text-gray-600">New Opportunities</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

