import { Paperclip, Mic, ArrowUp } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Button } from '@/components/ui'

export function PromptBoxShell({ className }) {
  return (
    <div className={cn('shrink-0 border-t border-border bg-background p-4', className)}>
      <div className="mx-auto max-w-3xl">
        <div className="relative rounded-xl border border-border bg-surface shadow-sm transition-shadow duration-200 focus-within:border-accent/50 focus-within:shadow-md focus-within:ring-1 focus-within:ring-accent/20">
          <textarea
            rows={1}
            placeholder="Describe the app you want to build..."
            disabled
            className="block w-full resize-none bg-transparent px-4 pb-12 pt-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          />

          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" disabled aria-label="Attach file">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" disabled aria-label="Voice input">
                <Mic className="h-4 w-4" />
              </Button>
            </div>

            <Button size="icon" disabled aria-label="Send prompt">
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <p className="mt-2 text-center text-xs text-muted">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  )
}
