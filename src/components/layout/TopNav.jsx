import {
  PanelLeft,
  PanelRight,
  Share2,
  MoreHorizontal,
  Zap,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { Button } from '@/components/ui'
import { useSidebarStore } from '@/store/sidebar.store'
import { useWorkspaceStore } from '@/store/workspace.store'

export function TopNav({ className }) {
  const { toggle, setMobileOpen } = useSidebarStore()
  const { currentProject, isWorkspaceOpen, toggleWorkspace } = useWorkspaceStore()

  return (
    <header
      className={cn(
        'flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border px-4',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
        >
          <PanelLeft className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="hidden lg:flex"
          onClick={toggle}
          aria-label="Toggle sidebar"
        >
          <PanelLeft className="h-4 w-4" />
        </Button>

        <div className="min-w-0">
          <h1 className="truncate text-sm font-medium">
            {currentProject?.name ?? 'New Project'}
          </h1>
          <p className="truncate text-xs text-muted-foreground">
            Describe your app and watch it come to life
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <div className="hidden items-center gap-1.5 rounded-lg bg-surface-elevated px-2.5 py-1 text-xs text-muted-foreground sm:flex">
          <Zap className="h-3 w-3 text-accent" />
          <span>Forge v0.1</span>
        </div>

        <Button variant="ghost" size="icon" aria-label="Share project">
          <Share2 className="h-4 w-4" />
        </Button>

        <Button variant="ghost" size="icon" aria-label="More options">
          <MoreHorizontal className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="xl:hidden"
          onClick={toggleWorkspace}
          aria-label={isWorkspaceOpen ? 'Hide workspace' : 'Show workspace'}
        >
          <PanelRight className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}
