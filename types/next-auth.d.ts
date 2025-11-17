import 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
      name?: string | null
      image?: string | null
      profileComplete?: boolean
    }
  }

  interface User {
    id: string
    profileComplete?: boolean
  }
}

