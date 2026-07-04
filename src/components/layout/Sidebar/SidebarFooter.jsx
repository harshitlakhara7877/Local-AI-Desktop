import { Settings, PanelLeftClose, PanelLeft } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Avatar, Tooltip } from '@/components/ui'
import { SidebarNavItem } from './SidebarNavItem'

const FOOTER_ITEMS = [
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function SidebarFooter({
  isCollapsed,
  activeNavId,
  onNavClick,
  onToggleCollapse,
}) {
  return (
    <div className="shrink-0 space-y-1 border-t border-border p-2">
      {FOOTER_ITEMS.map((item) => (
        <SidebarNavItem
          key={item.id}
          {...item}
          isActive={activeNavId === item.id}
          isCollapsed={isCollapsed}
          onClick={() => onNavClick(item.id)}
        />
      ))}

      {/* Profile */}
      {isCollapsed ? (
        <Tooltip label="Harsh — Pro plan" side="right">
          <button
            type="button"
            className="flex w-full items-center justify-center rounded-lg py-2 transition-colors hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Profile"
          >
            <Avatar fallback="H" size="sm" />
          </button>
        </Tooltip>
      ) : (
        <button
          type="button"
          className={cn(
            'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors duration-200',
            'hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          )}
        >
          <Avatar fallback="H" size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">Harsh</p>
            <p className="truncate text-xs text-muted-foreground">Pro plan</p>
          </div>
        </button>
      )}

      <div className="max-lg:hidden">
        <SidebarNavItem
          id="collapse"
          label={isCollapsed ? 'Expand' : 'Collapse'}
          icon={isCollapsed ? PanelLeft : PanelLeftClose}
          isActive={false}
          isCollapsed={isCollapsed}
          onClick={onToggleCollapse}
        />
      </div>
    </div>
  )
}
