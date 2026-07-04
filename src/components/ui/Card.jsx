import { cn } from '@/utils/cn'

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-surface p-4',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
