import { HTMLAttributes, forwardRef } from 'react'

export interface KPICardProps extends HTMLAttributes<HTMLDivElement> {
  label: string
  value: string | number
  trend?: 'up' | 'down' | 'stable'
  trendLabel?: string
  interpretation?: string
}

export const KPICard = forwardRef<HTMLDivElement, KPICardProps>(
  ({ label, value, trend, trendLabel, interpretation, className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`p-4 rounded-xl border border-[var(--biiotech-800)] bg-[var(--biiotech-800)]/50 ${className}`}
        {...props}
      >
        <p className="text-xs font-medium text-[var(--biiotech-400)] uppercase tracking-wider mb-1">
          {label}
        </p>
        <p className="text-2xl font-bold text-[var(--biiotech-50)] font-heading">
          {value}
        </p>
        {trend && (
          <div className="flex items-center gap-1 mt-1">
            <span className={`text-xs font-medium ${
              trend === 'up' ? 'text-green-400' :
              trend === 'down' ? 'text-red-400' :
              'text-[var(--biiotech-400)]'
            }`}>
              {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendLabel}
            </span>
          </div>
        )}
        {interpretation && (
          <p className="text-xs text-[var(--biiotech-400)] mt-1 italic">
            {interpretation}
          </p>
        )}
      </div>
    )
  }
)

KPICard.displayName = 'KPICard'
