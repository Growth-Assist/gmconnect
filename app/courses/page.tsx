import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { prisma } from '@/lib/prisma'
import { BookOpen, CheckCircle } from 'lucide-react'
import Link from 'next/link'

async function getCourses(userId: string) {
  const courses = await prisma.course.findMany({
    where: { isPublished: true },
    include: {
      lessons: true,
      progress: {
        where: { userId },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  return courses.map((course) => {
    const userProgress = course.progress[0]
    const completedLessons = userProgress
      ? (userProgress.completedLessons as string[])
      : []
    const progress = course.lessons.length > 0
      ? (completedLessons.length / course.lessons.length) * 100
      : 0

    return {
      ...course,
      progress,
      isCompleted: progress === 100,
    }
  })
}

export default async function CoursesPage() {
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

  const courses = await getCourses(session.user.id)

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">
            Skill Boost Micro-Courses
          </h1>
          <p className="text-gray-600">Enhance your business skills with curated micro-courses</p>
        </div>

        {courses.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No courses available at the moment.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map((course) => (
              <Link key={course.id} href={`/courses/${course.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  {course.thumbnail && (
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                  )}
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-heading font-semibold text-text-base flex-1">
                        {course.title}
                      </h3>
                      {course.isCompleted && (
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 ml-2" />
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.summary}</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{course.lessons.length} lessons</span>
                        <span>{Math.round(course.progress)}% complete</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-accent-orange h-2 rounded-full transition-all"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}

