import { create } from 'zustand'
import { MOCK_CONVERSATION } from '../data/mockConversation'

export const useChatStore = create((set, get) => ({
  messages: MOCK_CONVERSATION,
  prompt: '',
  isThinking: false,
  isStreaming: false,
  thinkingStatus: '',
  activeStreamId: null,
  selectedMessageId: null,
  error: null,

  setPrompt: (prompt) => set({ prompt }),
  setThinking: (isThinking, thinkingStatus = '') =>
    set({ isThinking, thinkingStatus }),
  setStreaming: (isStreaming, activeStreamId = null) =>
    set({ isStreaming, activeStreamId }),
  setError: (error) => set({ error }),
  setSelectedMessageId: (selectedMessageId) => set({ selectedMessageId }),

  addMessage: (message) =>
    set((s) => ({ messages: [...s.messages, message] })),

  updateMessage: (id, updates) =>
    set((s) => ({
      messages: s.messages.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    })),

  appendToMessage: (id, chunk) =>
    set((s) => ({
      messages: s.messages.map((m) =>
        m.id === id ? { ...m, content: m.content + chunk } : m,
      ),
    })),

  removeLastAssistantMessage: () =>
    set((s) => {
      const idx = [...s.messages].reverse().findIndex((m) => m.role === 'assistant')
      if (idx === -1) return s
      const realIdx = s.messages.length - 1 - idx
      return { messages: s.messages.filter((_, i) => i !== realIdx) }
    }),

  resetConversation: () =>
    set({
      messages: [],
      prompt: '',
      isThinking: false,
      isStreaming: false,
      thinkingStatus: '',
      activeStreamId: null,
      error: null,
    }),

  getMessage: (id) => get().messages.find((m) => m.id === id),
}))
