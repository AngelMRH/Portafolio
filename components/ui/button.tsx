import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-slate-900 text-white hover:bg-slate-700',
        outline:
          'border border-slate-200 text-slate-700 bg-white hover:border-slate-400 hover:text-slate-900',
        ghost:
          'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
        secondary:
          'bg-slate-100 text-slate-700 hover:bg-slate-200',
        destructive:
          'bg-red-500 text-white hover:bg-red-600',
        neon:
          'border border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900',
      },
      size: {
        default: 'h-10 px-6 py-2 rounded-md',
        sm: 'h-8 px-4 text-xs rounded-md',
        lg: 'h-12 px-8 text-base rounded-md',
        icon: 'h-10 w-10 rounded-md',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
