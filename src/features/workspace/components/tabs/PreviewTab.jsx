import { Monitor, Loader2 } from 'lucide-react'
import { EmptyState, ErrorState } from '@/components/feedback'
import { useWorkspaceStore } from '@/store/workspace.store'

export function PreviewTab() {
  const previewData = useWorkspaceStore((s) => s.previewData)

  if (previewData.status === 'loading') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
        <p className="text-sm text-muted-foreground">Building preview...</p>
      </div>
    )
  }

  if (previewData.status === 'error') {
    return (
      <ErrorState
        title="Preview failed"
        message="Something went wrong while loading the preview."
        action="Try regenerating the project"
        className="h-full"
      />
    )
  }

  if (previewData.status === 'ready' && previewData.url) {
    return (
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <Monitor className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">localhost:5173</span>
        </div>
        <iframe
          src={previewData.url}
          title="App preview"
          className="h-full w-full flex-1 bg-white"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    )
  }

  return (
    <EmptyState
      icon={Monitor}
      title="No preview yet"
      description="Your generated app will be shown here once the AI builds your project."
      className="h-full"
    />
  )
}
