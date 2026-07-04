import { createSuccessResponse } from '@/services/api'
import { mockAiProvider } from './providers/mockAi.provider'

/**
 * Chat service — swap mockAiProvider with Ollama provider later.
 * UI and hooks only talk to this layer.
 */
export const chatService = {
  /**
   * @param {string} prompt
   * @param {{ forceError?: boolean }} [options]
   */
  async sendPrompt(prompt, options) {
    return mockAiProvider.sendPrompt(prompt, options)
  },

  /**
   * @param {string} streamId
   * @returns {AsyncGenerator<import('./providers/mockAi.provider.js').StreamEvent>}
   */
  createStream(streamId) {
    return mockAiProvider.createStream(streamId)
  },

  /** @param {string} streamId */
  async stopGeneration(streamId) {
    return mockAiProvider.stopGeneration(streamId)
  },

  /** @param {string} prompt */
  async checkWarnings(prompt) {
    return mockAiProvider.checkWarnings(prompt)
  },

  /** Regenerate placeholder — wired through sendPrompt in useChat */
  async regenerate() {
    return createSuccessResponse({ streamId: crypto.randomUUID() })
  },
}
