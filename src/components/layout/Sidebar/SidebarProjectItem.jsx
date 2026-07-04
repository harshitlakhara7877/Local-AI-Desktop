import { motion } from 'framer-motion'
import { Pin, FolderOpen } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Tooltip } from '@/components/ui'
import { formatRelativeTime } from '@/features/history/utils/formatRelativeTime'

export function SidebarProjectItem({
  project,
  isActive,
  isCollapsed,
  onSelect,
}) {
  const button = (
    <motion.button
      type="button"
      onClick={() => onSelect(project.id)}
      whileHover={{ x: isCollapsed ? 0 : 2 }}
      whileTap={{ scale: 0.98 }}
      aria-current={isActive ? 'true' : undefined}
      className={cn(
        'group flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        isCollapsed && 'justify-center px-0 py-2',
        isActive
          ? 'bg-accent-muted text-accent'
          : 'text-muted-foreground hover:bg-surface-elevated hover:text-foreground',
      )}
    >
      <FolderOpen
        className={cn(
          'mt-0.5 h-3.5 w-3.5 shrink-0',
          isActive ? 'text-accent' : 'text-muted group-hover:text-foreground',
        )}
      />
      {!isCollapsed && (
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-sm font-medium">{project.name}</span>
            {project.pinned && (
              <Pin className="h-3 w-3 shrink-0 text-accent opacity-60" />
            )}
          </div>
          <span className="mt-0.5 block truncate text-xs opacity-60">
            {formatRelativeTime(project.updatedAt)}
          </span>
        </div>
      )}
    </motion.button>
  )

  if (isCollapsed) {
    return (
      <Tooltip label={project.name} side="right">
        {button}
      </Tooltip>
    )
  }

  return button
}
