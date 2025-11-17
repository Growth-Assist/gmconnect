'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Layout } from './Layout'
import { Card, CardContent } from './ui/Card'
import { MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'

interface Conversation {
  id: string
  participant1: {
    id: string
    name: string | null
    profile: {
      businessName: string
    } | null
  }
  participant2: {
    id: string
    name: string | null
    profile: {
      businessName: string
    } | null
  }
  messages: Array<{
    id: string
    content: string
    createdAt: Date
  }>
}

interface MessagesClientProps {
  conversations: Conversation[]
  currentUserId: string
}

export function MessagesClient({ conversations, currentUserId }: MessagesClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const userId = searchParams.get('userId')

  useEffect(() => {
    if (userId) {
      // Create or get conversation
      fetch('/api/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ participant2Id: userId }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.id) {
            router.push(`/messages/${data.id}`)
          }
        })
    }
  }, [userId, router])

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">Messages</h1>
          <p className="text-gray-600">Connect and communicate with other members</p>
        </div>

        {conversations.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No conversations yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {conversations.map((conversation) => {
              const otherParticipant =
                conversation.participant1.id === currentUserId
                  ? conversation.participant2
                  : conversation.participant1
              const otherProfile = otherParticipant.profile
              const lastMessage = conversation.messages[0]

              return (
                <Link key={conversation.id} href={`/messages/${conversation.id}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 rounded-full bg-primary-dark text-white flex items-center justify-center font-semibold flex-shrink-0">
                          {otherProfile?.businessName?.[0] || otherParticipant.name?.[0] || '?'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-text-base truncate">
                              {otherProfile?.businessName || otherParticipant.name || 'Member'}
                            </h3>
                            {lastMessage && (
                              <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                                {format(new Date(lastMessage.createdAt), 'MMM d')}
                              </span>
                            )}
                          </div>
                          {lastMessage && (
                            <p className="text-sm text-gray-600 truncate">
                              {lastMessage.content}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </Layout>
  )
}

