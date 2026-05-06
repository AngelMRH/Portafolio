import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center border px-2 py-0.5 text-xs font-mono font-medium transition-colors focus:outline-none',
  {
    variants: {
      variant: {
        default:
          'border-pg/40 bg-pg/10 text-pg shadow-[0_0_6px_rgba(0,255,65,0.2)]',
        secondary:
          'border-pg-border bg-pg-surface text-pg-text',
        outline:
          'border-pg-border text-pg-muted hover:border-pg/30 hover:text-pg-text',
        cyan:
          'border-pg/40 bg-pg/10 text-pg shadow-[0_0_6px_rgba(0,255,65,0.15)]',
        green:
          'border-pg-dim/40 bg-pg-dim/8 text-pg-dim',
        purple:
          'border-pg-amber/40 bg-pg-amber/10 text-pg-amber',
        amber:
          'border-pg-amber/40 bg-pg-amber/10 text-pg-amber',
        pink:
          'border-pg-amber/30 bg-pg-amber/5 text-pg-amber/80',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
