// TEMPORARY AUTH OVERRIDE FOR DEMO PURPOSES

export async function auth() {
  return {
    user: {
      id: "demo-user",
      name: "Demo User",
      email: "demo@example.com",
      image: null,
    }
  }
}

export async function getCurrentUser() {
  return {
    id: "demo-user",
    name: "Demo User",
    email: "demo@example.com",
    image: null,
  }
}

// If any part of your app imports other NextAuth helpers,
// you can safely stub them out here:
export function unstable_getServerSession() {
  return auth()
}
