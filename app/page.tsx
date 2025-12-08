import { redirect } from 'next/navigation'
// TEMPORARILY DISABLED FOR TESTING - BYPASSING AUTH
// import { getServerSession } from 'next-auth'
// import { authOptions } from '@/lib/auth'

export default async function Home() {
  // TEMPORARILY DISABLED FOR TESTING - Always redirect to dashboard
  redirect('/dashboard')
  
  // Original code (commented out for testing):
  // const session = await getServerSession(authOptions)
  // if (session) {
  //   redirect('/dashboard')
  // } else {
  //   redirect('/auth/signin')
  // }
}

