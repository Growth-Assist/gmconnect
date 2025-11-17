import Link from 'next/link'
import { LucideIcon } from 'lucide-react'
import { Card } from './ui/Card'
import { cn } from '@/lib/utils'

interface FeatureTileProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
  bgColor?: string
  iconColor?: string
}

export function FeatureTile({
  title,
  description,
  icon: Icon,
  href,
  bgColor = 'bg-blue-50',
  iconColor = 'text-accent-orange',
}: FeatureTileProps) {
  return (
    <Link href={href}>
      <Card className={cn('hover:shadow-lg transition-shadow cursor-pointer h-full', bgColor)}>
        <div className="flex items-start space-x-4">
          <div className={cn('p-3 rounded-lg bg-white', iconColor)}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-heading font-semibold text-lg mb-1 text-text-base">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        </div>
      </Card>
    </Link>
  )
}

