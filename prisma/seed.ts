import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10)
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@gmconnect.com' },
    update: {},
    create: {
      email: 'admin@gmconnect.com',
      name: 'Admin User',
      password: adminPassword,
      adminUser: {
        create: {
          role: 'super_admin',
        },
      },
    },
  })

  // Create test users
  const testUsers = []
  for (let i = 1; i <= 10; i++) {
    const password = await bcrypt.hash('password123', 10)
    const user = await prisma.user.upsert({
      where: { email: `member${i}@example.com` },
      update: {},
      create: {
        email: `member${i}@example.com`,
        name: `Member ${i}`,
        password: password,
        profile: {
          create: {
            businessName: `Business ${i}`,
            industry: ['Technology', 'Manufacturing', 'Services', 'Retail', 'Healthcare'][i % 5],
            website: `https://business${i}.com`,
            about: `We are a leading business in our industry, providing excellent services to our clients.`,
            idealCustomerProfile: 'Small to medium businesses looking for quality solutions',
            whatBusinessOffers: 'Professional services, consulting, and expert advice',
            whatLookingFor: 'Partnerships, suppliers, and new business opportunities',
            city: ['Manchester', 'Salford', 'Stockport', 'Bolton', 'Oldham'][i % 5],
            isApproved: i <= 8, // First 8 approved
          },
        },
      },
    })
    testUsers.push(user)
  }

  // Create events
  const events = []
  for (let i = 1; i <= 5; i++) {
    const event = await prisma.event.create({
      data: {
        title: `GMCC Networking Event ${i}`,
        description: `Join us for an exciting networking event where members can connect and share opportunities. This event features keynote speakers, breakout sessions, and networking opportunities.`,
        location: `Venue ${i}, Manchester`,
        date: new Date(Date.now() + i * 7 * 24 * 60 * 60 * 1000), // 7 days apart
        capacity: 50 + i * 10,
        isPublished: true,
      },
    })
    events.push(event)
  }

  // Create opportunities
  const opportunities = []
  for (let i = 1; i <= 8; i++) {
    const profile = await prisma.profile.findFirst({
      where: { businessName: `Business ${i}` },
    })
    if (profile) {
      const opp = await prisma.opportunity.create({
        data: {
          title: `Business Opportunity ${i}`,
          category: ['Partnership', 'Supplier', 'Client', 'Collaboration'][i % 4],
          summary: `We are looking for ${['partners', 'suppliers', 'clients', 'collaborators'][i % 4]} to help us grow our business. This is an excellent opportunity for the right company.`,
          postedById: profile.id,
          status: 'open',
        },
      })
      opportunities.push(opp)
    }
  }

  // Create perks
  const perks = []
  for (let i = 1; i <= 6; i++) {
    const profile = await prisma.profile.findFirst({
      where: { businessName: `Business ${i}` },
    })
    if (profile) {
      const perk = await prisma.perk.create({
        data: {
          title: `Special Offer ${i}`,
          description: `Exclusive discount for GMCC members. ${['20% off', 'Free consultation', 'Buy one get one', '10% discount'][i % 4]}`,
          category: ['discount', 'consultation', 'offer', 'partner'][i % 4],
          discount: ['20% OFF', 'FREE', 'BOGO', '10% OFF'][i % 4],
          validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
          postedById: profile.id,
          isActive: true,
        },
      })
      perks.push(perk)
    }
  }

  // Create tenders
  const tenders = []
  for (let i = 1; i <= 5; i++) {
    const tender = await prisma.tender.create({
      data: {
        organisation: `Organisation ${i}`,
        title: `Tender Opportunity ${i}`,
        budget: `£${(10 + i * 5) * 1000}`,
        closingDate: new Date(Date.now() + (14 + i * 7) * 24 * 60 * 60 * 1000),
        summary: `We are seeking proposals for ${['IT services', 'Marketing', 'Consulting', 'Manufacturing', 'Logistics'][i % 5]}. This is a significant opportunity for qualified suppliers.`,
        category: ['IT', 'Marketing', 'Consulting', 'Manufacturing', 'Logistics'][i % 5],
        externalUrl: `https://example.com/tender${i}`,
      },
    })
    tenders.push(tender)
  }

  // Create courses
  const courses = []
  for (let i = 1; i <= 4; i++) {
    const course = await prisma.course.create({
      data: {
        title: `Business Skills Course ${i}`,
        summary: `Learn essential business skills in ${['Marketing', 'Finance', 'Leadership', 'Sales'][i % 4]}. This micro-course is designed to help you grow your business.`,
        isPublished: true,
        lessons: {
          create: [
            {
              title: `Lesson 1: Introduction`,
              content: `Welcome to the course! In this lesson, we'll cover the basics and set the foundation for your learning journey.`,
              order: 1,
            },
            {
              title: `Lesson 2: Core Concepts`,
              content: `Now we'll dive into the core concepts that you need to understand. These principles will guide your practice.`,
              order: 2,
            },
            {
              title: `Lesson 3: Advanced Topics`,
              content: `In this final lesson, we'll explore advanced topics and best practices to take your skills to the next level.`,
              order: 3,
            },
          ],
        },
      },
    })
    courses.push(course)
  }

  // Create some event registrations
  if (events.length > 0 && testUsers.length > 0) {
    for (let i = 0; i < 3; i++) {
      await prisma.eventRegistration.create({
        data: {
          eventId: events[0].id,
          userId: testUsers[i].id,
        },
      })
    }
  }

  console.log('Database seeded successfully!')
  console.log(`Created:`)
  console.log(`- ${testUsers.length} test users with profiles`)
  console.log(`- ${events.length} events`)
  console.log(`- ${opportunities.length} opportunities`)
  console.log(`- ${perks.length} perks`)
  console.log(`- ${tenders.length} tenders`)
  console.log(`- ${courses.length} courses`)
  console.log(`\nAdmin credentials:`)
  console.log(`Email: admin@gmconnect.com`)
  console.log(`Password: admin123`)
  console.log(`\nTest user credentials:`)
  console.log(`Email: member1@example.com`)
  console.log(`Password: password123`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

