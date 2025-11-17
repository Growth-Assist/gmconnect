import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent } from '@/components/ui/Card'
import { prisma } from '@/lib/prisma'
import { MessageInput } from '@/components/MessageInput'
import { format } from 'date-fns'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

async function getConversation(id: string, userId: string) {
  return await prisma.conversation.findUnique({
    where: { id },
    include: {
      participant1: {
        include: { profile: true },
      },
      participant2: {
        include: { profile: true },
      },
      messages: {
        orderBy: { createdAt: 'asc' },
        include: {
          sender: {
            include: { profile: true },
          },
        },
      },
    },
  })
}

export default async function ConversationPage({ params }: { params: { id: string } }) {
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

  const conversation = await getConversation(params.id, session.user.id)

  if (!conversation) {
    return (
      <Layout>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-600">Conversation not found.</p>
          </CardContent>
        </Card>
      </Layout>
    )
  }

  const otherParticipant =
    conversation.participant1Id === session.user.id
      ? conversation.participant2
      : conversation.participant1
  const otherProfile = otherParticipant.profile

  return (
    <Layout>
      <div className="space-y-4">
        <Link href="/messages" className="flex items-center space-x-2 text-gray-600 hover:text-text-base">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to messages</span>
        </Link>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3 mb-4 pb-4 border-b">
              <div className="w-12 h-12 rounded-full bg-primary-dark text-white flex items-center justify-center font-semibold">
                {otherProfile?.businessName?.[0] || otherParticipant.name?.[0] || '?'}
              </div>
              <div>
                <h2 className="font-semibold text-text-base">
                  {otherProfile?.businessName || otherParticipant.name || 'Member'}
                </h2>
                {otherProfile?.industry && (
                  <p className="text-sm text-gray-600">{otherProfile.industry}</p>
                )}
              </div>
            </div>

            <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
              {conversation.messages.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No messages yet. Start the conversation!</p>
              ) : (
                conversation.messages.map((message) => {
                  const isOwn = message.senderId === session.user.id
                  return (
                    <div
                      key={message.id}
                      className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          isOwn
                            ? 'bg-accent-orange text-white'
                            : 'bg-gray-100 text-text-base'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        <p
                          className={`text-xs mt-1 ${
                            isOwn ? 'text-orange-100' : 'text-gray-500'
                          }`}
                        >
                          {format(new Date(message.createdAt), 'h:mm a')}
                        </p>
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            <MessageInput conversationId={conversation.id} />
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

