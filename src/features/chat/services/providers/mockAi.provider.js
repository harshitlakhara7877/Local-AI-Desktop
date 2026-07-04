import { delay } from '@/utils/delay'
import { randomBetween } from '@/utils/random'
import { createSuccessResponse, createErrorResponse } from '@/services/api'

/** @typedef {'thinking' | 'chunk' | 'files' | 'preview' | 'warning' | 'done' | 'error'} StreamEventType */

/**
 * @typedef {Object} StreamEvent
 * @property {StreamEventType} type
 * @property {string} [data]
 * @property {Object} [payload]
 */

const THINKING_STEPS = [
  '🧠 Understanding request...',
  '⚙️ Planning architecture...',
  '📂 Creating folder structure...',
  '💻 Writing components...',
  '🎨 Generating styles...',
  '✅ Project ready.',
]

const STREAM_RESPONSES = {
  default: `Great idea! I'll create that for you with a clean, modern architecture.

## What I'm building
- Responsive layout with Tailwind CSS
- Component-based structure
- Smooth animations and transitions
- Accessible, keyboard-friendly UI

\`\`\`javascript
function App() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <h1>Your App</h1>
    </main>
  )
}
\`\`\`

Check the **Preview** panel to see your app live!`,

  todo: `I'll build a polished Todo App with dark mode, local storage persistence, and smooth animations.

## Features
- Add, complete, and delete tasks
- Filter by All / Active / Completed
- Dark mode toggle
- Persistent storage via \`localStorage\`

\`\`\`javascript
export function useTodos() {
  const [todos, setTodos] = useState([])

  const addTodo = (text) =>
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text, done: false }])

  return { todos, addTodo }
}
\`\`\`

Your project is ready — check the **Preview** panel!`,
}

const activeStreams = new Map()

function pickResponse(prompt) {
  const lower = prompt.toLowerCase()
  if (lower.includes('todo')) return STREAM_RESPONSES.todo
  return STREAM_RESPONSES.default
}

function chunkText(text) {
  const words = text.split(/(\s+)/)
  const chunks = []
  let batch = ''
  for (const word of words) {
    batch += word
    if (batch.length >= randomBetween(3, 12)) {
      chunks.push(batch)
      batch = ''
    }
  }
  if (batch) chunks.push(batch)
  return chunks
}

export const mockAiProvider = {
  /**
   * @param {string} prompt
   * @param {{ forceError?: boolean }} [options]
   */
  async sendPrompt(prompt, options = {}) {
    await delay(randomBetween(300, 600))

    if (options.forceError) {
      return createErrorResponse(
        'GENERATION_FAILED',
        'Something went wrong while generating the project.',
        'Try again or edit your prompt.',
      )
    }

    const streamId = crypto.randomUUID()
    const abortController = new AbortController()
    activeStreams.set(streamId, { abortController, prompt })

    return createSuccessResponse({
      streamId,
      messageId: crypto.randomUUID(),
    })
  },

  /**
   * @param {string} streamId
   * @returns {AsyncGenerator<StreamEvent>}
   */
  async *createStream(streamId) {
    const stream = activeStreams.get(streamId)
    if (!stream) {
      yield { type: 'error', data: 'Stream not found' }
      return
    }

    const { abortController, prompt } = stream
    const signal = abortController.signal

    try {
      for (const step of THINKING_STEPS.slice(0, -1)) {
        if (signal.aborted) return
        yield { type: 'thinking', data: step }
        await delay(randomBetween(400, 900))
      }

      if (signal.aborted) return

      const fullText = pickResponse(prompt)
      const chunks = chunkText(fullText)

      for (const chunk of chunks) {
        if (signal.aborted) return
        yield { type: 'chunk', data: chunk }
        await delay(randomBetween(20, 60))
      }

      if (signal.aborted) return

      yield {
        type: 'files',
        payload: {
          projectName: prompt.toLowerCase().includes('todo')
            ? 'Todo App'
            : 'Generated App',
          files: prompt.toLowerCase().includes('todo')
            ? [
                { path: 'src/App.jsx', language: 'javascript' },
                { path: 'src/components/TodoItem.jsx', language: 'javascript' },
                { path: 'src/components/TodoList.jsx', language: 'javascript' },
                { path: 'src/hooks/useTodos.js', language: 'javascript' },
                { path: 'src/styles/App.css', language: 'css' },
                { path: 'package.json', language: 'json' },
              ]
            : [
                { path: 'src/App.jsx', language: 'javascript' },
                { path: 'src/index.css', language: 'css' },
                { path: 'README.md', language: 'markdown' },
              ],
        },
      }

      await delay(randomBetween(300, 500))
      if (signal.aborted) return

      yield {
        type: 'preview',
        payload: {
          url: 'about:blank',
          logs: [
            { level: 'info', message: 'Dev server starting...', time: Date.now() },
            { level: 'info', message: 'Compiled successfully in 842ms', time: Date.now() },
            { level: 'success', message: 'Preview ready at localhost:5173', time: Date.now() },
          ],
        },
      }

      yield { type: 'thinking', data: THINKING_STEPS.at(-1) }
      yield { type: 'done', data: fullText }
    } catch {
      yield {
        type: 'error',
        data: 'Generation interrupted.',
        payload: { action: 'Try again or edit your prompt.' },
      }
    } finally {
      activeStreams.delete(streamId)
    }
  },

  /** @param {string} streamId */
  stopGeneration(streamId) {
    const stream = activeStreams.get(streamId)
    if (stream) {
      stream.abortController.abort()
      activeStreams.delete(streamId)
      return createSuccessResponse({ stopped: true })
    }
    return createSuccessResponse({ stopped: false })
  },

  /** Simulate occasional warning */
  async checkWarnings(prompt) {
    await delay(100)
    if (prompt.length > 500) {
      return createSuccessResponse({
        warning: 'Long prompts may take longer to process. Consider being more concise.',
      })
    }
    return createSuccessResponse({ warning: null })
  },
}
