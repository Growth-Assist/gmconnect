'use client'

import { useState } from 'react'
import { Button } from './ui/Button'
import { CheckCircle } from 'lucide-react'

interface Lesson {
  id: string
  title: string
  content: string
}

interface LessonContentProps {
  lesson: Lesson
  isCompleted: boolean
}

export function LessonContent({ lesson, isCompleted }: LessonContentProps) {
  const [isExpanded, setIsExpanded] = useState(isCompleted)
  const [completed, setCompleted] = useState(isCompleted)

  const handleComplete = async () => {
    try {
      const response = await fetch(`/api/courses/lessons/${lesson.id}/complete`, {
        method: 'POST',
      })

      if (response.ok) {
        setCompleted(true)
      }
    } catch (error) {
      console.error('Error completing lesson:', error)
    }
  }

  return (
    <div>
      {isExpanded ? (
        <div className="space-y-3">
          <div className="prose max-w-none text-gray-700 whitespace-pre-line">
            {lesson.content}
          </div>
          {!completed && (
            <Button size="sm" onClick={handleComplete}>
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark as Complete
            </Button>
          )}
          {completed && (
            <p className="text-sm text-green-600 font-medium flex items-center space-x-1">
              <CheckCircle className="w-4 h-4" />
              <span>Completed</span>
            </p>
          )}
        </div>
      ) : (
        <button
          onClick={() => setIsExpanded(true)}
          className="text-sm text-accent-orange hover:underline"
        >
          View lesson →
        </button>
      )}
    </div>
  )
}

