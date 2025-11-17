import { getServerSession } from 'next-auth'
import { NextResponse } from 'next/server'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const lesson = await prisma.lesson.findUnique({
      where: { id: params.id },
      include: { course: true },
    })

    if (!lesson) {
      return NextResponse.json({ error: 'Lesson not found' }, { status: 404 })
    }

    // Get or create progress
    let progress = await prisma.courseProgress.findUnique({
      where: {
        courseId_userId: {
          courseId: lesson.courseId,
          userId: session.user.id,
        },
      },
    })

    const completedLessons = progress
      ? (progress.completedLessons as string[])
      : []

    if (!completedLessons.includes(params.id)) {
      const updatedCompleted = [...completedLessons, params.id]

      progress = await prisma.courseProgress.upsert({
        where: {
          courseId_userId: {
            courseId: lesson.courseId,
            userId: session.user.id,
          },
        },
        create: {
          courseId: lesson.courseId,
          userId: session.user.id,
          completedLessons: updatedCompleted,
        },
        update: {
          completedLessons: updatedCompleted,
        },
      })
    }

    return NextResponse.json(progress)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

