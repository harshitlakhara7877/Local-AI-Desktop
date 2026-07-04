import { useEffect, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import { MessageSquare } from 'lucide-react'
import { EmptyState } from '@/components/feedback'
import { useSettingsStore } from '@/store/settings.store'
import { useChatStore } from '../store/chat.store'
import { Message } from './Message'
import { ThinkingIndicator } from './ThinkingIndicator'

export function ChatWindow({ onRegenerate, onRetry }) {
  const scrollRef = useRef(null)
  const bottomRef = useRef(null)
  const messages = useChatStore((s) => s.messages)
  const isThinking = useChatStore((s) => s.isThinking)
  const thinkingStatus = useChatStore((s) => s.thinkingStatus)
  const autoScroll = useSettingsStore((s) => s.autoScroll)

  const lastAssistantId = [...messages]
    .reverse()
    .find((m) => m.role === 'assistant')?.id

  useEffect(() => {
    if (autoScroll && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isThinking, thinkingStatus, autoScroll])

  if (messages.length === 0 && !isThinking) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="Start building something amazing"
        description="Describe the app you want to create in the prompt box below. ForgeAI will generate it for you."
        className="flex-1"
      />
    )
  }

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-3xl py-4">
        {messages.map((message) => (
          <Message
            key={message.id}
            message={message}
            onRegenerate={onRegenerate}
            onRetry={onRetry}
            isLastAssistant={message.id === lastAssistantId}
          />
        ))}

        <AnimatePresence>
          {isThinking && <ThinkingIndicator status={thinkingStatus} />}
        </AnimatePresence>

        <div ref={bottomRef} className="h-1" aria-hidden="true" />
      </div>
    </div>
  )
}
