'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from './ui/Button'
import { CalendarCheck, CalendarX } from 'lucide-react'

interface EventRegistrationButtonProps {
  eventId: string
  isRegistered: boolean
}

export function EventRegistrationButton({ eventId, isRegistered }: EventRegistrationButtonProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/events/${eventId}/register`, {
        method: isRegistered ? 'DELETE' : 'POST',
      })

      if (response.ok) {
        router.refresh()
      }
    } catch (error) {
      console.error('Registration error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      onClick={handleRegister}
      disabled={isLoading}
      variant={isRegistered ? 'outline' : 'primary'}
      className="w-full"
    >
      {isRegistered ? (
        <>
          <CalendarX className="w-4 h-4 mr-2" />
          Cancel Registration
        </>
      ) : (
        <>
          <CalendarCheck className="w-4 h-4 mr-2" />
          Register for Event
        </>
      )}
    </Button>
  )
}

