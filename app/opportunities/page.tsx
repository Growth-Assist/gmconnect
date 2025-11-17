import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { Briefcase, Plus, MessageSquare, Filter } from 'lucide-react'
import Link from 'next/link'
import { OpportunitiesList } from '@/components/OpportunitiesList'

async function getOpportunities() {
  return await prisma.opportunity.findMany({
    where: { status: 'open' },
    orderBy: { createdAt: 'desc' },
    include: {
      postedBy: {
        include: { user: true },
      },
    },
  })
}

export default async function OpportunitiesPage() {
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

  const opportunities = await getOpportunities()

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading font-bold text-text-base mb-2">
              Leads & Opportunities
            </h1>
            <p className="text-gray-600">Browse and apply for business opportunities</p>
          </div>
          <Link href="/opportunities/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Post Opportunity
            </Button>
          </Link>
        </div>

        <OpportunitiesList opportunities={opportunities} />
      </div>
    </Layout>
  )
}

