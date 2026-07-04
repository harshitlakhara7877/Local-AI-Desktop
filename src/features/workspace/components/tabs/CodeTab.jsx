import { Code2 } from 'lucide-react'
import { EmptyState } from '@/components/feedback'

export function CodeTab() {
  return (
    <EmptyState
      icon={Code2}
      title="No code to display"
      description="Select a file from the explorer to view its source code here."
      className="h-full"
    />
  )
}
