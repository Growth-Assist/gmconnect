import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { FileText, Download, ExternalLink, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import Link from 'next/link'

async function getTenders() {
  return await prisma.tender.findMany({
    orderBy: { closingDate: 'asc' },
  })
}

export default async function TendersPage() {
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

  const tenders = await getTenders()

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">Tenders</h1>
          <p className="text-gray-600">View and apply for available tenders</p>
        </div>

        {tenders.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No tenders available at the moment.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {tenders.map((tender) => (
              <Card key={tender.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-heading font-semibold text-text-base mb-1">
                        {tender.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{tender.organisation}</p>
                      {tender.category && (
                        <span className="inline-flex items-center px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                          {tender.category}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 line-clamp-3">{tender.summary}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    {tender.budget && (
                      <div>
                        <p className="text-gray-600">Budget</p>
                        <p className="font-semibold text-text-base">{tender.budget}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-gray-600">Closing Date</p>
                      <p className="font-semibold text-text-base flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{format(new Date(tender.closingDate), 'MMM d, yyyy')}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {tender.downloadLink && (
                      <Link href={tender.downloadLink} target="_blank">
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </Link>
                    )}
                    {tender.externalUrl && (
                      <Link href={tender.externalUrl} target="_blank">
                        <Button size="sm">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </Link>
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

