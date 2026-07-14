import { HTMLAttributes, forwardRef } from 'react'

type BadgeColor = 'gold' | 'green' | 'yellow' | 'blue' | 'gray'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: BadgeColor
}

const colorStyles: Record<BadgeColor, string> = {
  gold: 'bg-[var(--gold)]/10 text-[var(--gold)]',
  green: 'bg-green-900/50 text-green-400',
  yellow: 'bg-yellow-900/50 text-yellow-400',
  blue: 'bg-blue-900/50 text-blue-400',
  gray: 'bg-[var(--biiotech-700)] text-[var(--biiotech-300)]',
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ color = 'gray', className = '', children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`inline-flex text-xs px-2 py-0.5 rounded-full font-medium ${colorStyles[color]} ${className}`}
        {...props}
      >
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'
