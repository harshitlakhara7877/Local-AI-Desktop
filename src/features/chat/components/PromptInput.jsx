import { useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Paperclip, Mic, ArrowUp, Square } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Button } from '@/components/ui'
import { useChatStore } from '../store/chat.store'

const MAX_CHARS = 4000

export function PromptInput({
  onSend,
  onStop,
  isLoading,
  isStreaming,
  className,
}) {
  const textareaRef = useRef(null)
  const prompt = useChatStore((s) => s.prompt)
  const setPrompt = useChatStore((s) => s.setPrompt)

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }, [])

  useEffect(() => {
    adjustHeight()
  }, [prompt, adjustHeight])

  const canSend = prompt.trim().length > 0 && !isLoading && !isStreaming
  const charCount = prompt.length
  const isNearLimit = charCount > MAX_CHARS * 0.9

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (canSend) onSend()
    }
  }

  function handleSend() {
    if (canSend) onSend()
  }

  return (
    <div className={cn('shrink-0 border-t border-border bg-background p-4', className)}>
      <div className="mx-auto max-w-3xl">
        <motion.div
          layout
          className={cn(
            'relative rounded-xl border bg-surface shadow-sm transition-all duration-200',
            isLoading || isStreaming
              ? 'border-accent/30 ring-1 ring-accent/20'
              : 'border-border focus-within:border-accent/50 focus-within:shadow-md focus-within:ring-1 focus-within:ring-accent/20',
          )}
        >
          <textarea
            ref={textareaRef}
            rows={1}
            value={prompt}
            onChange={(e) => {
              if (e.target.value.length <= MAX_CHARS) setPrompt(e.target.value)
            }}
            onKeyDown={handleKeyDown}
            disabled={isLoading || isStreaming}
            placeholder="Describe the app you want to build — e.g. 'A todo app with dark mode and drag-and-drop'..."
            aria-label="Prompt input"
            className="block w-full resize-none bg-transparent px-4 pb-12 pt-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          />

          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                disabled={isLoading || isStreaming}
                aria-label="Attach file"
              >
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                disabled={isLoading || isStreaming}
                aria-label="Voice input"
              >
                <Mic className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <AnimatePresence>
                {charCount > 0 && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={cn(
                      'text-xs tabular-nums',
                      isNearLimit ? 'text-warning' : 'text-muted',
                    )}
                  >
                    {charCount.toLocaleString()}/{MAX_CHARS.toLocaleString()}
                  </motion.span>
                )}
              </AnimatePresence>

              {isStreaming ? (
                <Button
                  size="icon"
                  variant="secondary"
                  onClick={onStop}
                  aria-label="Stop generating"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                </Button>
              ) : (
                <Button
                  size="icon"
                  onClick={handleSend}
                  disabled={!canSend}
                  aria-label="Send prompt"
                  className={cn(canSend && 'shadow-sm shadow-accent/25')}
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        <p className="mt-2 text-center text-xs text-muted">
          {isStreaming
            ? 'Generating response...'
            : 'Enter to send · Shift+Enter for new line'}
        </p>
      </div>
    </div>
  )
}
