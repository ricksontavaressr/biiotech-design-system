import { HTMLAttributes, forwardRef } from 'react'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  bordered?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ hover = true, bordered = true, className = '', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`rounded-xl bg-[var(--biiotech-800)]/50 ${bordered ? 'border border-[var(--biiotech-800)]' : ''} ${hover ? 'hover:border-[var(--gold)]/30 transition-all duration-[var(--transition-normal)]' : ''} ${className}`}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'
