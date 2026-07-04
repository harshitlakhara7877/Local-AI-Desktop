import { cn } from '@/utils/cn'

export function Tooltip({ children, label, side = 'right', className }) {
  return (
    <div className={cn('group/tooltip relative inline-flex', className)}>
      {children}
      <span
        role="tooltip"
        className={cn(
          'pointer-events-none absolute z-50 whitespace-nowrap rounded-md bg-surface-elevated px-2 py-1 text-xs font-medium text-foreground opacity-0 shadow-lg ring-1 ring-border transition-opacity duration-150',
          'group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100',
          'peer-focus-visible:opacity-100',
          side === 'right' && 'left-full top-1/2 ml-2 -translate-y-1/2',
          side === 'bottom' && 'left-1/2 top-full mt-2 -translate-x-1/2',
        )}
      >
        {label}
      </span>
    </div>
  )
}
