'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { User, LogOut } from 'lucide-react'
import { Button } from './ui/Button'

export function Header() {
  const { data: session } = useSession()

  return (
    <header className="bg-primary-dark text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <h1 className="text-2xl font-heading font-bold">GM Connect</h1>
            <span className="text-sm text-gray-300">The GMCC Members App</span>
          </Link>
          <div className="flex items-center space-x-4">
            {session && (
              <>
                <Link href="/profile">
                  <Button variant="ghost" size="sm" className="text-white hover:bg-primary-dark-secondary">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => signOut()}
                  className="text-white hover:bg-primary-dark-secondary"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

