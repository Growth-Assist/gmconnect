'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { CheckCircle, XCircle, Shield } from 'lucide-react'

interface Member {
  id: string
  isApproved: boolean
  isBlocked: boolean
}

interface MemberActionsProps {
  member: Member
}

export function MemberActions({ member }: MemberActionsProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleAction = async (action: 'approve' | 'block' | 'unblock') => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/admin/members/${member.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      })

      if (response.ok) {
        router.refresh()
      }
    } catch (error) {
      console.error('Error updating member:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center space-x-2">
      {!member.isApproved && (
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleAction('approve')}
          disabled={isLoading}
        >
          <CheckCircle className="w-4 h-4 mr-1" />
          Approve
        </Button>
      )}
      {!member.isBlocked ? (
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleAction('block')}
          disabled={isLoading}
        >
          <XCircle className="w-4 h-4 mr-1" />
          Block
        </Button>
      ) : (
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleAction('unblock')}
          disabled={isLoading}
        >
          <Shield className="w-4 h-4 mr-1" />
          Unblock
        </Button>
      )}
    </div>
  )
}

