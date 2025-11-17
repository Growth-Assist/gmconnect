import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { prisma } from '@/lib/prisma'
import { Briefcase } from 'lucide-react'

async function getOpportunities() {
  return await prisma.opportunity.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      postedBy: {
        include: { user: true },
      },
    },
  })
}

export default async function AdminOpportunitiesPage() {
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

  const opportunities = await getOpportunities()

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">Opportunity Management</h1>
          <p className="text-gray-600">Review and manage business opportunities</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Opportunities ({opportunities.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {opportunities.map((opp) => (
                <div key={opp.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-text-base mb-1">{opp.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Posted by {opp.postedBy.businessName}
                      </p>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                        opp.status === 'open' ? 'bg-green-100 text-green-800' :
                        opp.status === 'closed' ? 'bg-gray-100 text-gray-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {opp.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

