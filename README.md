# GM Connect - The GMCC Members App

A fully functional MVP mobile-first web app for members of the Greater Manchester Chamber of Commerce.

## Features

- **Authentication**: Email/password login with NextAuth
- **Member Profiles**: Complete business profiles with public-facing business cards
- **Business Matchmaking**: AI-assisted matching with other members
- **Leads & Opportunities**: Browse and post business opportunities
- **Member Perks**: Marketplace for exclusive discounts and offers
- **Tenders**: View and apply for available tenders
- **Events**: Discover, register, and manage events
- **Skill Boost**: Micro-courses with progress tracking
- **Messaging**: Two-way messaging between members
- **Admin Dashboard**: Manage members, events, and content

## Tech Stack

- **Next.js 14** (App Router)
- **React Server Components**
- **TailwindCSS** for styling
- **Prisma** for ORM
- **PostgreSQL** database
- **NextAuth** for authentication
- **Lucide React** for icons
- **Chart.js** for charts
- **Zod** for validation

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your database URL and NextAuth configuration:
```
DATABASE_URL="postgresql://user:password@localhost:5432/gmconnect?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

4. Set up the database:
```bash
npx prisma db push
npx prisma generate
```

5. Seed the database with sample data:
```bash
npm run db:seed
```

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## Default Credentials

After seeding:

**Admin:**
- Email: `admin@gmconnect.com`
- Password: `admin123`

**Test User:**
- Email: `member1@example.com`
- Password: `password123`

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── admin/             # Admin pages
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard
│   ├── profile/           # Profile pages
│   └── ...                # Feature pages
├── components/            # React components
│   ├── ui/               # UI components
│   └── admin/            # Admin components
├── lib/                   # Utility functions
├── prisma/                # Prisma schema and seed
└── public/                # Static assets
```

## Branding

The app uses GMCC brand colors:
- Primary Dark: `#0D1B2A`
- Secondary Dark: `#1B263B`
- Accent Orange: `#FF8C00`
- Light Grey: `#F4F7FA`
- Base Text: `#1E293B`

Typography:
- Headings: Poppins
- Body: Inter

## Deployment

The app is optimized for Vercel deployment:

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy!

## License

This project is proprietary software for Greater Manchester Chamber of Commerce.

