import { cn } from '@/utils/cn'

export function ResizeHandle({ className }) {
  return (
    <div
      className={cn(
        'group relative flex w-px items-center justify-center bg-border transition-colors',
        'after:absolute after:inset-y-0 after:-left-1 after:-right-1 after:content-[""]',
        'hover:bg-accent/50 data-[separator]:active:bg-accent',
        className,
      )}
    >
      <div className="z-10 h-8 w-1 rounded-full bg-border opacity-0 transition-opacity group-hover:opacity-100 group-data-[separator]:active:opacity-100" />
    </div>
  )
}
