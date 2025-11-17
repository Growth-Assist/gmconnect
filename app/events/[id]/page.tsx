import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { Calendar, MapPin, Users, Clock, UserCheck } from 'lucide-react'
import { format } from 'date-fns'
import { EventRegistrationButton } from '@/components/EventRegistrationButton'

async function getEvent(id: string) {
  return await prisma.event.findUnique({
    where: { id },
    include: {
      registrations: {
        include: {
          user: {
            include: { profile: true },
          },
        },
      },
    },
  })
}

export default async function EventDetailPage({ params }: { params: { id: string } }) {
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

  const event = await getEvent(params.id)

  if (!event) {
    return (
      <Layout>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-600">Event not found.</p>
          </CardContent>
        </Card>
      </Layout>
    )
  }

  const isRegistered = event.registrations.some((reg) => reg.userId === session.user.id)

  return (
    <Layout>
      <div className="space-y-6">
        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-64 object-cover rounded-lg"
          />
        )}
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">{event.title}</h1>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-2 text-gray-700">
                <Calendar className="w-5 h-5 text-accent-orange" />
                <span>
                  {format(new Date(event.date), 'EEEE, MMMM d, yyyy')}
                  {event.endDate && ` - ${format(new Date(event.endDate), 'MMMM d, yyyy')}`}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <Clock className="w-5 h-5 text-accent-orange" />
                <span>{format(new Date(event.date), 'h:mm a')}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <MapPin className="w-5 h-5 text-accent-orange" />
                <span>{event.location}</span>
              </div>
              {event.capacity && (
                <div className="flex items-center space-x-2 text-gray-700">
                  <Users className="w-5 h-5 text-accent-orange" />
                  <span>
                    {event.registrations.length} / {event.capacity} registered
                  </span>
                </div>
              )}
            </div>

            <div className="prose max-w-none mb-6">
              <p className="text-gray-700 whitespace-pre-line">{event.description}</p>
            </div>

            <EventRegistrationButton eventId={event.id} isRegistered={isRegistered} />
          </CardContent>
        </Card>

        {event.registrations.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <UserCheck className="w-5 h-5 text-accent-orange" />
                <span>Attendees ({event.registrations.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {event.registrations.map((reg) => (
                  <div key={reg.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-background-light">
                    <div className="w-10 h-10 rounded-full bg-primary-dark text-white flex items-center justify-center font-semibold">
                      {reg.user.profile?.businessName?.[0] || reg.user.name?.[0] || '?'}
                    </div>
                    <div>
                      <p className="font-medium text-text-base">
                        {reg.user.profile?.businessName || reg.user.name || 'Member'}
                      </p>
                      {reg.user.profile?.industry && (
                        <p className="text-sm text-gray-600">{reg.user.profile.industry}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  )
}

