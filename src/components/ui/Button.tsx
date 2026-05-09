import { motion, type HTMLMotionProps } from 'framer-motion'
import { clsx } from 'clsx'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:   'bg-[var(--c-blue)] text-white hover:bg-[var(--c-blue-hover)]',
  secondary: 'border border-[var(--c-border-2)] text-[var(--c-text-1)] hover:border-[var(--c-navy)] bg-transparent',
  ghost:     'border border-[var(--c-border)] text-[var(--c-text-2)] hover:border-[var(--c-navy)] hover:text-[var(--c-text-1)] bg-transparent',
  danger:    'border border-red-200 text-red-600 hover:bg-red-50 bg-transparent',
}

const sizes: Record<Size, string> = {
  sm:  'px-4 py-2 text-xs',
  md:  'px-5 py-2.5 text-sm',
  lg:  'px-7 py-3.5 text-sm',
}

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'size'> {
  variant?: Variant
  size?: Size
}

export function Button({ variant = 'primary', size = 'md', className, ...props }: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={clsx(
        'relative inline-flex items-center justify-center gap-2',
        'rounded-lg font-semibold font-body',
        'transition-colors duration-150 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}
