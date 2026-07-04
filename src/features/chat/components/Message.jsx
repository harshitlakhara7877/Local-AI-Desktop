import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { Sparkles } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Avatar } from '@/components/ui'
import { useSettingsStore } from '@/store/settings.store'
import { formatMessageTime } from '../utils/formatMessage'
import { CodeBlock } from './CodeBlock'
import { MessageActions } from './MessageActions'
import { TypingIndicator } from './TypingIndicator'

export function Message({
  message,
  onRegenerate,
  onRetry,
  isLastAssistant,
}) {
  const showTimestamps = useSettingsStore((s) => s.showTimestamps)
  const isUser = message.role === 'user'
  const isStreaming = message.status === 'streaming'

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn('group flex gap-3 px-4 py-4', isUser && 'flex-row-reverse')}
    >
      {isUser ? (
        <Avatar fallback="U" size="sm" className="mt-0.5 shrink-0" />
      ) : (
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-muted">
          <Sparkles className="h-4 w-4 text-accent" />
        </div>
      )}

      <div className={cn('min-w-0 flex-1', isUser && 'flex flex-col items-end')}>
        <div
          className={cn(
            'relative max-w-[85%] rounded-2xl px-4 py-3',
            isUser
              ? 'bg-accent text-white'
              : 'bg-surface-elevated text-foreground',
            message.status === 'error' && 'border border-error/30 bg-error/5',
          )}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
          ) : message.status === 'error' ? (
            <div>
              <p className="text-sm text-error">{message.content}</p>
              {message.errorAction && (
                <p className="mt-1 text-xs text-muted-foreground">{message.errorAction}</p>
              )}
            </div>
          ) : (
            <div className="prose prose-invert prose-sm max-w-none prose-headings:font-semibold prose-headings:text-foreground prose-p:text-foreground/90 prose-p:leading-relaxed prose-li:text-foreground/90 prose-strong:text-foreground prose-code:rounded prose-code:bg-background prose-code:px-1 prose-code:py-0.5 prose-code:text-accent prose-code:before:content-none prose-code:after:content-none">
              <ReactMarkdown
                components={{
                  code({ className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '')
                    const codeStr = String(children).replace(/\n$/, '')
                    if (match || codeStr.includes('\n')) {
                      return <CodeBlock language={match?.[1]}>{codeStr}</CodeBlock>
                    }
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    )
                  },
                  pre({ children }) {
                    return <>{children}</>
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
              {isStreaming && <TypingIndicator />}
            </div>
          )}
        </div>

        <div
          className={cn(
            'mt-1.5 flex items-center gap-2',
            isUser ? 'flex-row-reverse' : 'flex-row',
          )}
        >
          {showTimestamps && (
            <span className="text-[11px] text-muted">
              {formatMessageTime(message.createdAt)}
            </span>
          )}
          {!isUser && (
            <MessageActions
              content={message.content}
              role={message.role}
              status={message.status}
              onRegenerate={isLastAssistant ? onRegenerate : undefined}
              onRetry={message.status === 'error' ? onRetry : undefined}
              isStreaming={isStreaming}
            />
          )}
        </div>
      </div>
    </motion.div>
  )
}
