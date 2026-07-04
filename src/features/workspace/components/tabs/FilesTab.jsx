import { FolderTree, FileCode, File } from 'lucide-react'
import { EmptyState } from '@/components/feedback'
import { cn } from '@/utils/cn'
import { useWorkspaceStore } from '@/store/workspace.store'

function FileIcon({ path }) {
  if (path.endsWith('.jsx') || path.endsWith('.js') || path.endsWith('.ts'))
    return <FileCode className="h-3.5 w-3.5 text-accent" />
  return <File className="h-3.5 w-3.5 text-muted-foreground" />
}

export function FilesTab() {
  const files = useWorkspaceStore((s) => s.generatedFiles)

  if (files.length === 0) {
    return (
      <EmptyState
        icon={FolderTree}
        title="No files yet"
        description="Files will appear here after the AI generates your project structure."
        className="h-full"
      />
    )
  }

  return (
    <div className="p-2">
      <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
        Project Files
      </p>
      <ul className="space-y-0.5">
        {files.map((file) => (
          <li key={file.path}>
            <button
              type="button"
              className={cn(
                'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm',
                'text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground',
              )}
            >
              <FileIcon path={file.path} />
              <span className="truncate font-mono text-xs">{file.path}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
