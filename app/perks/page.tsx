import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { prisma } from '@/lib/prisma'
import { Gift, Tag } from 'lucide-react'
import { format } from 'date-fns'

async function getPerks() {
  return await prisma.perk.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' },
    include: {
      postedBy: {
        include: { user: true },
      },
    },
  })
}

export default async function PerksPage() {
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

  const perks = await getPerks()

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">
            Member Perks
          </h1>
          <p className="text-gray-600">Exclusive discounts and offers from fellow members</p>
        </div>

        {perks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Gift className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No perks available at the moment.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {perks.map((perk) => (
              <Card key={perk.id} className="overflow-hidden">
                <div className="bg-gradient-to-r from-accent-orange to-orange-500 p-6 text-white">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Tag className="w-5 h-5" />
                        <span className="text-sm uppercase tracking-wide">
                          {perk.category}
                        </span>
                      </div>
                      <h3 className="text-2xl font-heading font-bold mb-2">{perk.title}</h3>
                      {perk.discount && (
                        <p className="text-xl font-bold">{perk.discount}</p>
                      )}
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-700 mb-4">{perk.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <p className="text-sm text-gray-600">
                      From <span className="font-medium">{perk.postedBy.businessName}</span>
                    </p>
                    {perk.validUntil && (
                      <p className="text-xs text-gray-500">
                        Valid until {format(new Date(perk.validUntil), 'MMM d, yyyy')}
                      </p>
                    )}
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

