import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Tooltip } from '@/components/ui'

export function SidebarSearch({
  isCollapsed,
  query,
  onChange,
  isFocused,
  onFocus,
  onBlur,
  onClear,
}) {
  const inputRef = useRef(null)

  useEffect(() => {
    if (isFocused && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isFocused])

  if (isCollapsed) {
    return (
      <Tooltip label="Search projects" side="right">
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onFocus}
          aria-label="Search projects"
          className="flex w-full items-center justify-center rounded-lg py-2 text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Search className="h-4 w-4" />
        </motion.button>
      </Tooltip>
    )
  }

  return (
    <div className="relative px-2">
      <Search className="pointer-events-none absolute left-5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder="Search projects..."
        aria-label="Search projects"
        className={cn(
          'w-full rounded-lg border border-transparent bg-surface-elevated py-2 pl-9 pr-8 text-sm text-foreground',
          'placeholder:text-muted-foreground',
          'transition-all duration-200',
          'focus:border-accent/30 focus:bg-background focus:outline-none focus:ring-2 focus:ring-accent/20',
        )}
      />
      <AnimatePresence>
        {query && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
