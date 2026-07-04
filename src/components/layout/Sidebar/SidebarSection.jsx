import { cn } from '@/utils/cn'

export function SidebarSection({ title, isCollapsed, children, className }) {
  if (isCollapsed) return null

  return (
    <div className={cn('px-2', className)}>
      <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
        {title}
      </p>
      <div className="space-y-0.5">{children}</div>
    </div>
  )
}
