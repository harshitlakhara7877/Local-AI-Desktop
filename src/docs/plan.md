# Project

1. Frontend Requirements
You are a Senior Frontend Engineer at an AI startup.

We are building an industry-level AI App Builder inspired by products like Lovable, Cursor, Claude, and ChatGPT.

IMPORTANT:

This project is FRONTEND ONLY.

There is NO backend yet.

Every feature must work using fake data and mock APIs.

Later, the fake services will be replaced with Ollama without changing the UI.

Never hardcode business logic inside components.

Always separate:

- UI
- State
- Services
- Types
- Hooks

Use React best practices.

Use functional components.

Use reusable components.

Prefer composition over duplication.

Use clean folder structure.

Follow SOLID principles where appropriate.

Never generate huge files.

Each component should have one responsibility.

Never use inline styles.

Use TailwindCSS. (

"Make UI better than Lovable."

Instead, define concrete design principles:

8px spacing system
Rounded corners (consistent radius)
Smooth 150–250ms transitions
Accessible color contrast
Clear typography hierarchy
Responsive behavior
Keyboard accessibility
Skeleton loaders
Empty states
Error states
Consistent iconography
)

Always make the UI responsive.

Never use random colors.

Create a modern AI SaaS interface.

Animations should use Framer Motion.

Loading states are required.

Empty states are required.

Error states are required.

Accessibility matters.

Keyboard shortcuts should be considered.

The UI should feel smoother than Lovable.

Never use placeholder lorem ipsum.

Generate realistic AI responses.

Create production-quality code.

2. Folder Strucutre
forge-ai/
│
├── docs/
│
├── public/
│
├── src/
│
│ ├── app/
│ │
│ │ ├── layouts/
│ │ ├── pages/
│ │ ├── providers/
│ │ └── router/
│ │
│ ├── assets/
│ │
│ ├── components/
│ │
│ │ ├── animations/
│ │ ├── common/
│ │ ├── feedback/
│ │ ├── layout/
│ │ └── ui/
│ │
│ ├── constants/
│ │
│ ├── features/
│ │
│ │ ├── chat/
│ │ │
│ │ │ ├── components/
│ │ │ ├── hooks/
│ │ │ ├── services/
│ │ │ ├── store/
│ │ │ ├── types/
│ │ │ └── utils/
│ │ │
│ │ ├── workspace/
│ │ ├── files/
│ │ ├── preview/
│ │ ├── history/
│ │ └── settings/
│ │
│ ├── hooks/
│ ├── services/
│ ├── store/
│ ├── styles/
│ ├── types/
│ └── utils/
│
├── .gitignore
├── package.json
└── vite.config.js

3. Feature Architecture
Example:

 
features/chat/

components/

ChatWindow.jsx

Message.jsx

PromptInput.jsx

TypingIndicator.jsx

MessageActions.jsx

hooks/

useChat.js

services/

chat.service.js

store/

chat.store.js

types/

message.types.js

utils/

formatMessage.js
 
Everything chat-related stays together.


4. Global Components
Reusable UI lives here:

 
components/ui/

Button

Input

Textarea

Card

Badge

Avatar

Modal

Tabs

Tooltip

Dropdown

Toast
 
These components should contain no business logic.


5. State Management
We'll use Zustand.

Not everything belongs in global state.


Global State
 
Theme

Sidebar

Workspace

Current Project

Settings

Notifications
 

Feature State
Chat owns:

 
Messages

Streaming

Typing

Prompt

Selected Message
 
Files own:

 
Selected File

Expanded Folders

Open Tabs
 
Preview owns:

 
Loading

URL

Errors
 
Don't put everything in one giant store.

# Backend Requirements
1. Service Layer
The UI NEVER talks directly to APIs.

Never do this:

 
fetch(...)
 
inside components.

Instead:

 
PromptInput

↓

chatService.sendPrompt()

↓

Backend
 
Later:

 
chatService

↓

Ollama
 
Nothing else changes.

2. API Contract
Every service returns the same shape.

Example

 
{
success:true,

data:{},

error:null
}
 
Never return random structures.

8. Fake Backend
We'll simulate:

 
Thinking

↓

Streaming

↓

File Generation

↓

Preview Generation
 
using

 
Promises

setTimeout

Generators
 
Everything should behave like a real backend.


19. Future Backend
Tomorrow:

 
Frontend

↓

Node

↓

Ollama

↓

Qwen
 
The frontend doesn't know.

22. Preview
Phase 2

 
Fake iframe
 
Later

 
Local Dev Server

↓

iframe
 
No UI changes.


23. Theme
Theme state should be global.

Every component reads:

 
Theme

↓

Tailwind

↓

Render
 
Never manually toggle every component.

Future AI Providers
The frontend should never care.

Today

 
Mock AI
 
Tomorrow

 
Ollama
 
Next month

 
OpenAI
 
Next year

 
Your own model
 
Everything works.

--------------------------------------------------------------------------------
Prompt 1 — Generate the Project
Use this first:

 
Create the complete frontend architecture for an AI App Builder.

Requirements:

- React + Vite
- TailwindCSS
- React Router
- Zustand
- Framer Motion

Create only the folder structure.

Do NOT generate feature implementations yet.

Include:

app

pages

layouts

components

features

hooks

services

store

types

utils

assets

styles

Each folder should contain only the necessary starter files.

Everything must follow scalable production architecture.

Do not overengineer.

Return clean code.
 
--------------------------------------------------------------------------------

Prompt 2 — Layout
 
Create a modern AI SaaS dashboard layout.

The layout should contain:

Left Sidebar

Top Navigation

Main Chat Area

Right Workspace

Bottom Prompt Box

The right workspace should contain tabs:

Preview

Files

Code

Console

The layout must be responsive.

Resizable panels.

Smooth animations.

Professional spacing.

Do not add fake AI logic yet.

Focus entirely on UI and UX.

Use TailwindCSS.

Use Framer Motion.

The design should feel cleaner and more modern than Lovable.
This is the overall structure of the application.

# Information Architecture

ForgeAI

│

├── Dashboard

│ ├── New Chat

│ ├── History

│ ├── Templates

│ └── Settings

│

└── Workspace

├── Sidebar

├── Chat

├── Preview

├── File Explorer

├── Code Viewer

└── Console


-------------------------------------------------------------------------------- 

Prompt 3 — Sidebar
 
Build an AI application sidebar.

Include:

Logo

New Chat

Search

Recent Projects

History

Pinned Projects

Settings

Profile

The sidebar should collapse smoothly.

Hover animations.

Keyboard friendly.

Scrollable history.

Modern SaaS styling.

Rules:

Scroll independently.
Collapse to icons.
Smooth expand/collapse.
Tooltips when collapsed.
Active item highlighted.

No backend.

Use mock data.
 
--------------------------------------------------------------------------------

Prompt 4 — Chat
 
Create a ChatGPT-quality chat interface.

Features:

User messages

AI messages

Markdown rendering

Code blocks

Copy button

Typing indicator

Thinking indicator

Auto scrolling

Regenerate button

Stop button

Retry button

Timestamp

Modern spacing.

No backend.

Use fake conversation data.

The UI should feel premium.

-------------------------------------------------------------------------------- 

Prompt 5 — Prompt Input
 
Create a prompt input like ChatGPT.

Features:

Auto-resizing textarea.

Placeholder that inspires action.

Send button

Attach button

Microphone placeholder

Character count

Enter to send

Shift + Enter for new line

Disabled state

Loading state

Keyboard shortcuts

Professional animations.
 
--------------------------------------------------------------------------------

Prompt 6 — Fake AI
 
Create a fake AI service.

The service should simulate:

Thinking

Streaming

Generating files

Preview generation

Errors

Warnings

Loading

Use setTimeout.

Everything should return Promises.

The frontend should not know this is fake.

Design the service so it can later be replaced with Ollama.
 
--------------------------------------------------------------------------------

Prompt 7 — File Explorer
 
Create a VS Code style file explorer.

Include:

Folders

Files

Icons

Expand

Collapse

Selection

Rename

Delete

Create

Context menu

Drag and drop placeholder

Use fake project data.

Professional animations.
 
--------------------------------------------------------------------------------

Prompt 8 — Preview
 
Create a Preview workspace.

Tabs:

Preview

Code

Files

Console

Loading state

Empty state

Error state

Responsive.

Use placeholder iframe for now.

Later this will connect to the backend.
 
--------------------------------------------------------------------------------

Prompt 9 — Fake AI Response
 
Create realistic AI mock responses.

Example:

User:

Build me a Todo App.

AI should stream:

Understanding request...

Planning architecture...

Generating Navbar...

Generating Components...

Generating Styles...

Creating Files...

Done.

Also return:

Project Name

Files

Console logs

Preview URL placeholder

Everything should look realistic.
 
--------------------------------------------------------------------------------

Prompt 10 — Polish
 
Review the entire frontend.

Improve:

Spacing

Animations

Accessibility

Responsiveness

Loading

Error handling

Component organization

Performance

Code quality

Do not change functionality.

Only improve UX.
 
--------------------------------------------------------------------------------

Prompt 11 — Empty States

Every feature needs a friendly empty state.

Examples:

No chats:

Start your first project.

Describe what you'd like to build.

No files:

Files will appear after the AI generates your project.

No preview:

Your generated app will be shown here.

Avoid generic "No data found."

--------------------------------------------------------------------------------

Prompt 12 —  Loading States

Instead of spinners everywhere, prefer:

Skeleton loaders
Typing indicators
Progress messages

Example:

🧠 Understanding request...

⚙ Planning components...

📂 Creating folders...

💻 Writing code...

✅ Project ready.

This makes waiting feel meaningful.

Prompt 12 — Error States

Instead of:

Error.

Use actionable messages:

Something went wrong while generating the project.

Try again or edit your prompt.

Every error should tell the user what they can do next.

-------------------------------------------------------------------------------- 

Prompt 13 — Keyboard Shortcuts

Design with keyboard users in mind:

Shortcut Action
Enter Send prompt
Shift + Enter New line
Ctrl/Cmd + K Open command palette (future)
Ctrl/Cmd + B Toggle sidebar
Esc Close modal



