import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { FileText, Plus } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'

async function getTenders() {
  return await prisma.tender.findMany({
    orderBy: { closingDate: 'asc' },
  })
}

export default async function AdminTendersPage() {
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

  const tenders = await getTenders()

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading font-bold text-text-base mb-2">Tender Management</h1>
            <p className="text-gray-600">Manage available tenders</p>
          </div>
          <Link href="/admin/tenders/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Tender
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Tenders ({tenders.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tenders.map((tender) => (
                <div key={tender.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-text-base mb-1">{tender.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{tender.organisation}</p>
                      <p className="text-sm text-gray-500">
                        Closes: {format(new Date(tender.closingDate), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <Link href={`/admin/tenders/${tender.id}/edit`}>
                      <Button variant="outline" size="sm">Edit</Button>
                    </Link>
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

