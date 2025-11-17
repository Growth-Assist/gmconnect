import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Briefcase, MessageSquare, Calendar } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'

interface Opportunity {
  id: string
  title: string
  category: string
  summary: string
  status: string
  createdAt: Date
  postedBy: {
    id: string
    businessName: string
    userId: string
    user: {
      id: string
    }
  }
}

interface OpportunitiesListProps {
  opportunities: Opportunity[]
}

export function OpportunitiesList({ opportunities }: OpportunitiesListProps) {
  if (opportunities.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No opportunities available at the moment.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {opportunities.map((opp) => (
        <Card key={opp.id}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-xl font-heading font-semibold text-text-base mb-1">
                  {opp.title}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                    {opp.category}
                  </span>
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{format(new Date(opp.createdAt), 'MMM d, yyyy')}</span>
                  </span>
                </div>
              </div>
            </div>

            <p className="text-gray-700 mb-4 line-clamp-3">{opp.summary}</p>

            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Posted by <span className="font-medium">{opp.postedBy.businessName}</span>
              </p>
              <div className="flex items-center space-x-2">
                <Link href={`/messages?userId=${opp.postedBy.userId}`}>
                  <Button size="sm" variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                </Link>
                <Button size="sm">Apply</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

