import { getServerSession } from 'next-auth'
import { NextResponse } from 'next/server'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const opportunitySchema = z.object({
  title: z.string().min(1),
  category: z.string().min(1),
  summary: z.string().min(1),
  status: z.enum(['open', 'closed', 'filled']).optional(),
})

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { profile: true },
    })

    if (!user?.profile) {
      return NextResponse.json({ error: 'Profile required' }, { status: 400 })
    }

    const body = await req.json()
    const data = opportunitySchema.parse(body)

    const opportunity = await prisma.opportunity.create({
      data: {
        ...data,
        postedById: user.profile.id,
        status: data.status || 'open',
      },
    })

    return NextResponse.json(opportunity)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const opportunities = await prisma.opportunity.findMany({
      where: { status: 'open' },
      orderBy: { createdAt: 'desc' },
      include: {
        postedBy: {
          include: { user: true },
        },
      },
    })

    return NextResponse.json(opportunities)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

