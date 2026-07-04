import { Terminal } from 'lucide-react'
import { EmptyState } from '@/components/feedback'
import { cn } from '@/utils/cn'
import { useWorkspaceStore } from '@/store/workspace.store'

const LEVEL_STYLES = {
  info: 'text-muted-foreground',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
}

export function ConsoleTab() {
  const logs = useWorkspaceStore((s) => s.consoleLogs)

  if (logs.length === 0) {
    return (
      <EmptyState
        icon={Terminal}
        title="Console is empty"
        description="Build logs and runtime output will appear here during generation."
        className="h-full"
      />
    )
  }

  return (
    <div className="space-y-1 p-3 font-mono text-xs">
      {logs.map((log, i) => (
        <div key={i} className={cn('flex gap-2', LEVEL_STYLES[log.level] ?? LEVEL_STYLES.info)}>
          <span className="shrink-0 opacity-50">›</span>
          <span>{log.message}</span>
        </div>
      ))}
    </div>
  )
}
