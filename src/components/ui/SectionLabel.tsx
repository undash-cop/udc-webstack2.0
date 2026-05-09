import { clsx } from 'clsx'
import type { ReactNode } from 'react'

interface SectionLabelProps {
  children: ReactNode
  className?: string
  variant?: 'cyan' | 'orange'
}

export function SectionLabel({ children, className, variant = 'cyan' }: SectionLabelProps) {
  return (
    <span className={clsx(
      variant === 'cyan' ? 'badge-cyan' : 'badge-orange',
      className
    )}>
      {children}
    </span>
  )
}
