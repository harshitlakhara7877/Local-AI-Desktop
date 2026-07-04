/** @type {import('../types/message.types.js').Message[]} */
export const MOCK_CONVERSATION = [
  {
    id: 'msg-1',
    role: 'user',
    content: 'Build me a modern Todo App with dark mode support.',
    createdAt: '2026-07-04T09:00:00Z',
    status: 'complete',
  },
  {
    id: 'msg-2',
    role: 'assistant',
    content: `I'll build a polished Todo App with dark mode, local storage persistence, and smooth animations.

## Features
- Add, complete, and delete tasks
- Filter by All / Active / Completed
- Dark mode toggle with system preference
- Persistent storage via \`localStorage\`

## Project Structure

\`\`\`
src/
├── components/
│   ├── TodoList.jsx
│   ├── TodoItem.jsx
│   └── FilterBar.jsx
├── hooks/
│   └── useTodos.js
└── App.jsx
\`\`\`

Here's the core hook:

\`\`\`javascript
export function useTodos() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) =>
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text, done: false }])

  return { todos, addTodo }
}
\`\`\`

Your project is ready — check the **Preview** panel to see it live!`,
    createdAt: '2026-07-04T09:01:30Z',
    status: 'complete',
  },
]
