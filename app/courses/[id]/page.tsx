import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { prisma } from '@/lib/prisma'
import { CheckCircle, Circle } from 'lucide-react'
import { LessonContent } from '@/components/LessonContent'

async function getCourse(id: string, userId: string) {
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      lessons: {
        orderBy: { order: 'asc' },
      },
      progress: {
        where: { userId },
      },
    },
  })

  if (!course) return null

  const userProgress = course.progress[0]
  const completedLessons = userProgress
    ? (userProgress.completedLessons as string[])
    : []

  return {
    ...course,
    completedLessons,
  }
}

export default async function CourseDetailPage({ params }: { params: { id: string } }) {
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

  const course = await getCourse(params.id, session.user.id)

  if (!course) {
    return (
      <Layout>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-600">Course not found.</p>
          </CardContent>
        </Card>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        {course.thumbnail && (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-64 object-cover rounded-lg"
          />
        )}
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">{course.title}</h1>
          <p className="text-gray-600">{course.summary}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {course.lessons.map((lesson, index) => {
                const isCompleted = course.completedLessons.includes(lesson.id)
                return (
                  <div key={lesson.id} className="border rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-300 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <h3 className="font-semibold text-text-base mb-1">
                          Lesson {index + 1}: {lesson.title}
                        </h3>
                        <LessonContent lesson={lesson} isCompleted={isCompleted} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

