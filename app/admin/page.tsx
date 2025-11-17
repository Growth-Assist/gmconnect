import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { prisma } from '@/lib/prisma'
import { Users, Calendar, FileText, Briefcase, Gift, BarChart3 } from 'lucide-react'
import Link from 'next/link'

async function getAdminStats() {
  const [
    totalMembers,
    pendingApprovals,
    totalEvents,
    totalOpportunities,
    totalPerks,
    totalTenders,
  ] = await Promise.all([
    prisma.profile.count(),
    prisma.profile.count({ where: { isApproved: false } }),
    prisma.event.count(),
    prisma.opportunity.count(),
    prisma.perk.count(),
    prisma.tender.count(),
  ])

  return {
    totalMembers,
    pendingApprovals,
    totalEvents,
    totalOpportunities,
    totalPerks,
    totalTenders,
  }
}

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  if (!session) {
    redirect('/auth/signin')
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { adminUser: true },
  })

  if (!user?.adminUser) {
    redirect('/dashboard')
  }

  const stats = await getAdminStats()

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage the GM Connect platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Members</p>
                  <p className="text-2xl font-bold text-text-base">{stats.totalMembers}</p>
                </div>
                <Users className="w-8 h-8 text-accent-orange" />
              </div>
              {stats.pendingApprovals > 0 && (
                <Link href="/admin/members" className="text-sm text-accent-orange hover:underline mt-2 block">
                  {stats.pendingApprovals} pending approvals
                </Link>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Events</p>
                  <p className="text-2xl font-bold text-text-base">{stats.totalEvents}</p>
                </div>
                <Calendar className="w-8 h-8 text-accent-orange" />
              </div>
              <Link href="/admin/events" className="text-sm text-accent-orange hover:underline mt-2 block">
                Manage events
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Opportunities</p>
                  <p className="text-2xl font-bold text-text-base">{stats.totalOpportunities}</p>
                </div>
                <Briefcase className="w-8 h-8 text-accent-orange" />
              </div>
              <Link href="/admin/opportunities" className="text-sm text-accent-orange hover:underline mt-2 block">
                Manage opportunities
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Perks</p>
                  <p className="text-2xl font-bold text-text-base">{stats.totalPerks}</p>
                </div>
                <Gift className="w-8 h-8 text-accent-orange" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tenders</p>
                  <p className="text-2xl font-bold text-text-base">{stats.totalTenders}</p>
                </div>
                <FileText className="w-8 h-8 text-accent-orange" />
              </div>
              <Link href="/admin/tenders" className="text-sm text-accent-orange hover:underline mt-2 block">
                Manage tenders
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/admin/members">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-accent-orange" />
                  <span>Member Management</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Approve, block, and manage member profiles</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/events">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-accent-orange" />
                  <span>Event Management</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Create, edit, and publish events</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </Layout>
  )
}

