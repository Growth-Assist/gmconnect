'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Users, Briefcase, Gift, FileText, Calendar, BookOpen, MessageSquare, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/matchmaking', icon: Users, label: 'Match' },
  { href: '/opportunities', icon: Briefcase, label: 'Leads' },
  { href: '/perks', icon: Gift, label: 'Perks' },
  { href: '/tenders', icon: FileText, label: 'Tenders' },
  { href: '/events', icon: Calendar, label: 'Events' },
  { href: '/courses', icon: BookOpen, label: 'Courses' },
  { href: '/messages', icon: MessageSquare, label: 'Messages' },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-primary-dark text-white z-50 border-t border-primary-dark-secondary">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center px-3 py-2 rounded-lg transition-colors',
                  isActive
                    ? 'text-accent-orange bg-primary-dark-secondary'
                    : 'text-gray-300 hover:text-white hover:bg-primary-dark-secondary'
                )}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

