import { ChatWindow } from './ChatWindow'
import { PromptInput } from './PromptInput'
import { useChat } from '../hooks/useChat'

export function ChatPanel() {
  const { sendMessage, stopGeneration, regenerateMessage, retryLastMessage, isLoading, isStreaming } =
    useChat()

  return (
    <>
      <ChatWindow onRegenerate={regenerateMessage} onRetry={retryLastMessage} />
      <PromptInput
        onSend={() => sendMessage()}
        onStop={stopGeneration}
        isLoading={isLoading}
        isStreaming={isStreaming}
      />
    </>
  )
}
