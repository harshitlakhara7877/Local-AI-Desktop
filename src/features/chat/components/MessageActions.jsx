import { Copy, RefreshCw, RotateCcw, Eye } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui'
import { copyToClipboard } from '../utils/formatMessage'
import { useWorkspaceStore } from '@/store/workspace.store'

export function MessageActions({
  content,
  role,
  status,
  onRegenerate,
  onRetry,
  isStreaming,
}) {
  const { setWorkspaceOpen, setActiveTab } = useWorkspaceStore()

  const handleOpenPreview = () => {
    setActiveTab('preview')
    setWorkspaceOpen(true)
  }
  if (isStreaming) return null

  async function handleCopy() {
    const ok = await copyToClipboard(content)
    if (ok) toast.success('Copied to clipboard')
    else toast.error('Failed to copy')
  }

  return (
    <div className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        onClick={handleCopy}
        aria-label="Copy message"
      >
        <Copy className="h-3.5 w-3.5" />
      </Button>

      {role === 'assistant' && status === 'complete' && onRegenerate && (
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={onRegenerate}
          aria-label="Regenerate response"
        >
          <RefreshCw className="h-3.5 w-3.5" />
        </Button>
      )}

      {status === 'error' && onRetry && (
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={onRetry}
          aria-label="Retry"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </Button>
      )}

      {role === 'assistant' && status === 'complete' && (
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={handleOpenPreview}
          aria-label="View Preview"
        >
          <Eye className="h-3.5 w-3.5" />
        </Button>
      )}
    </div>
  )
}
