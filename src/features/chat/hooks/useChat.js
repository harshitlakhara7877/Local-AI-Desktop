import { useCallback, useRef } from 'react'
import { toast } from 'sonner'
import { useChatStore } from '../store/chat.store'
import { chatService } from '../services/chat.service'
import { useWorkspaceStore } from '@/store/workspace.store'

export function useChat() {
  const streamRef = useRef(null)
  const {
    prompt,
    isThinking,
    isStreaming,
    activeStreamId,
    setPrompt,
    setThinking,
    setStreaming,
    setError,
    addMessage,
    updateMessage,
    appendToMessage,
    removeLastAssistantMessage,
    messages,
  } = useChatStore()

  const { setCurrentProject, setActiveTab, setGeneratedFiles, setPreviewData, setConsoleLogs } =
    useWorkspaceStore()

  const processStream = useCallback(
    async (streamId, assistantMessageId) => {
      streamRef.current = streamId

      try {
        for await (const event of chatService.createStream(streamId)) {
          if (streamRef.current !== streamId) break

          switch (event.type) {
            case 'thinking':
              setThinking(true, event.data)
              break

            case 'chunk':
              setThinking(false, '')
              updateMessage(assistantMessageId, { status: 'streaming' })
              appendToMessage(assistantMessageId, event.data ?? '')
              break

            case 'files':
              if (event.payload) {
                setCurrentProject({
                  id: crypto.randomUUID(),
                  name: event.payload.projectName,
                })
                setGeneratedFiles(event.payload.files)
                setPreviewData({ url: null, status: 'loading' })
                setActiveTab('files')
              }
              break

            case 'preview':
              if (event.payload) {
                setPreviewData({ url: event.payload.url, status: 'ready' })
                setConsoleLogs(event.payload.logs ?? [])
              }
              break

            case 'warning':
              if (event.data) toast.warning(event.data)
              break

            case 'done':
              setThinking(false, '')
              updateMessage(assistantMessageId, { status: 'complete' })
              break

            case 'error':
              setThinking(false, '')
              updateMessage(assistantMessageId, {
                status: 'error',
                content: event.data ?? 'Something went wrong.',
                errorAction: event.payload?.action ?? 'Try again or edit your prompt.',
              })
              break
          }
        }
      } catch {
        updateMessage(assistantMessageId, {
          status: 'error',
          content: 'Something went wrong while generating the project.',
          errorAction: 'Try again or edit your prompt.',
        })
      } finally {
        setStreaming(false, null)
        setThinking(false, '')
        streamRef.current = null
      }
    },
    [
      setThinking,
      updateMessage,
      appendToMessage,
      setStreaming,
      setCurrentProject,
      setGeneratedFiles,
      setActiveTab,
      setPreviewData,
      setConsoleLogs,
    ],
  )

  const sendMessage = useCallback(
    async (text) => {
      const content = (text ?? prompt).trim()
      if (!content || isStreaming || isThinking) return

      setPrompt('')
      setError(null)

      addMessage({
        id: crypto.randomUUID(),
        role: 'user',
        content,
        createdAt: new Date().toISOString(),
        status: 'complete',
      })

      const warningResult = await chatService.checkWarnings(content)
      if (warningResult.success && warningResult.data?.warning) {
        toast.warning(warningResult.data.warning)
      }

      setStreaming(true)

      const result = await chatService.sendPrompt(content)

      if (!result.success) {
        setStreaming(false)
        addMessage({
          id: crypto.randomUUID(),
          role: 'assistant',
          content: result.error?.message ?? 'Generation failed.',
          errorAction: result.error?.action,
          createdAt: new Date().toISOString(),
          status: 'error',
        })
        return
      }

      const { streamId, messageId } = result.data

      addMessage({
        id: messageId,
        role: 'assistant',
        content: '',
        createdAt: new Date().toISOString(),
        status: 'pending',
      })

      setStreaming(true, streamId)
      setThinking(true, '🧠 Understanding request...')
      await processStream(streamId, messageId)
    },
    [
      prompt,
      isStreaming,
      isThinking,
      setPrompt,
      setError,
      addMessage,
      setStreaming,
      setThinking,
      processStream,
    ],
  )

  const stopGeneration = useCallback(async () => {
    if (!activeStreamId) return
    streamRef.current = null
    await chatService.stopGeneration(activeStreamId)
    setStreaming(false, null)
    setThinking(false, '')

    const lastAssistant = [...useChatStore.getState().messages]
      .reverse()
      .find((m) => m.role === 'assistant' && m.status === 'streaming')

    if (lastAssistant) {
      updateMessage(lastAssistant.id, {
        status: 'complete',
        content: lastAssistant.content || 'Generation stopped.',
      })
    }

    toast.info('Generation stopped')
  }, [activeStreamId, setStreaming, setThinking, updateMessage])

  const regenerateMessage = useCallback(async () => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user')
    if (!lastUser || isStreaming) return

    removeLastAssistantMessage()
    await sendMessage(lastUser.content)
  }, [messages, isStreaming, removeLastAssistantMessage, sendMessage])

  const retryLastMessage = useCallback(async () => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user')
    if (!lastUser || isStreaming) return

    removeLastAssistantMessage()
    await sendMessage(lastUser.content)
  }, [messages, isStreaming, removeLastAssistantMessage, sendMessage])

  return {
    sendMessage,
    stopGeneration,
    regenerateMessage,
    retryLastMessage,
    isLoading: isThinking && !isStreaming,
    isStreaming,
    isThinking,
  }
}
