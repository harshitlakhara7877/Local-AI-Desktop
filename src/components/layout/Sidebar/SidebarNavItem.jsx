import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { Tooltip } from '@/components/ui'

export function SidebarNavItem({
  id,
  label,
  icon: Icon,
  isActive,
  isCollapsed,
  onClick,
  variant = 'default',
}) {
  const button = (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ x: isCollapsed ? 0 : 2 }}
      whileTap={{ scale: 0.98 }}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'group relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
        isCollapsed && 'justify-center px-0',
        variant === 'primary' && !isActive && 'text-foreground',
        !isActive && 'text-muted-foreground hover:bg-surface-elevated hover:text-foreground',
        isActive && 'bg-accent-muted text-accent',
      )}
    >
      {isActive && (
        <motion.span
          layoutId="sidebar-active"
          className="absolute inset-0 rounded-lg bg-accent-muted"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
      <Icon className="relative h-4 w-4 shrink-0" />
      {!isCollapsed && <span className="relative truncate">{label}</span>}
    </motion.button>
  )

  if (isCollapsed) {
    return (
      <Tooltip label={label} side="right">
        {button}
      </Tooltip>
    )
  }

  return button
}
