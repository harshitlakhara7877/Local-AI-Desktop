import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Tooltip } from '@/components/ui'
import { APP_NAME } from '@/constants/app'

export function SidebarLogo({ isCollapsed, className }) {
  const logo = (
    <div
      className={cn(
        'flex h-14 shrink-0 items-center gap-3 border-b border-border px-4',
        isCollapsed && 'justify-center px-0',
        className,
      )}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-accent-muted"
      >
        <Sparkles className="h-4 w-4 text-accent" />
      </motion.div>
      {!isCollapsed && (
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.15 }}
          className="truncate text-sm font-semibold tracking-tight"
        >
          {APP_NAME}
        </motion.span>
      )}
    </div>
  )

  if (isCollapsed) {
    return (
      <Tooltip label={APP_NAME} side="right">
        {logo}
      </Tooltip>
    )
  }

  return logo
}
