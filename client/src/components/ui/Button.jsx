import { cva } from 'class-variance-authority'
import { cn } from '../../lib/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary: 'gradient-bg text-white shadow-sm hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98]',
        secondary: 'bg-transparent border border-border text-foreground hover:bg-muted hover:border-accent/30',
        ghost: 'bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted',
        outline: 'bg-transparent border border-border text-foreground hover:bg-accent hover:text-white hover:border-accent'
      },
      size: {
        sm: 'h-9 px-4 text-sm rounded-lg',
        md: 'h-12 px-6 text-base rounded-xl',
        lg: 'h-14 px-8 text-lg rounded-xl'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md'
    }
  }
)

export function Button({ className, variant, size, children, ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  )
}
