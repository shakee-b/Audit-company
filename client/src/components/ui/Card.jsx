import { cn } from '../../lib/cn'

export function Card({ className, children, hover = false, featured = false, ...props }) {
  if (featured) {
    return (
      <div className="rounded-xl bg-gradient-to-br from-accent via-accent-secondary to-accent p-[2px]">
        <div
          className={cn(
            'h-full w-full rounded-[calc(12px-2px)] bg-card p-6',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-card p-6 shadow-md',
        hover && 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children }) {
  return <div className={cn('mb-4', className)}>{children}</div>
}

export function CardTitle({ className, children }) {
  return <h3 className={cn('text-xl font-semibold', className)}>{children}</h3>
}

export function CardDescription({ className, children }) {
  return <p className={cn('text-muted-foreground', className)}>{children}</p>
}

export function CardContent({ className, children }) {
  return <div className={cn(className)}>{children}</div>
}
