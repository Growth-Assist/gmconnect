import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
          {
            'bg-accent-orange text-white hover:bg-orange-600 focus:ring-accent-orange':
              variant === 'primary',
            'bg-primary-dark text-white hover:bg-primary-dark-secondary focus:ring-primary-dark':
              variant === 'secondary',
            'border-2 border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white':
              variant === 'outline',
            'text-base-text hover:bg-background-light': variant === 'ghost',
          },
          {
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-4 py-2 text-base': size === 'md',
            'px-6 py-3 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'

