import { HTMLAttributes, forwardRef } from 'react'

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  title?: string
  subtitle?: string
  muted?: boolean
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ title, subtitle, muted = false, className = '', children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={`py-20 ${muted ? 'bg-[var(--biiotech-800)]/30' : ''} ${className}`}
        {...props}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {title && (
            <div className="mb-12 text-center">
              {title && (
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--biiotech-50)] font-heading">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-4 text-[var(--biiotech-400)] max-w-2xl mx-auto">
                  {subtitle}
                </p>
              )}
            </div>
          )}
          {children}
        </div>
      </section>
    )
  }
)

Section.displayName = 'Section'
