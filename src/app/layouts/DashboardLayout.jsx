import { useCallback } from 'react'
import { PanelGroup as Group, Panel, PanelResizeHandle as Separator } from 'react-resizable-panels'
import { AnimatePresence, motion } from 'framer-motion'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopNav } from '@/components/layout/TopNav'
import { ChatPanel } from '@/features/chat'
import { WorkspacePanel } from '@/features/workspace'
import { useSidebarStore } from '@/store/sidebar.store'
import { useWorkspaceStore } from '@/store/workspace.store'
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut'
import { ResizeHandle } from '@/components/layout/ResizeHandle'

function ChatColumn() {
  return (
    <div className="flex h-full min-w-0 flex-col bg-background">
      <TopNav />
      <div className="flex flex-1 flex-col overflow-hidden">
        <ChatPanel />
      </div>
    </div>
  )
}

export function DashboardLayout() {
  const { toggle } = useSidebarStore()
  const { isWorkspaceOpen, setWorkspaceOpen } = useWorkspaceStore()

  const handleToggleSidebar = useCallback(() => toggle(), [toggle])
  useKeyboardShortcut('mod+b', handleToggleSidebar)

  return (
    <div className="flex h-dvh overflow-hidden bg-background text-foreground selection:bg-accent/20 selection:text-accent">
      <Sidebar />

      <main className="relative flex min-w-0 flex-1 flex-col">
        {/* Desktop: resizable split view */}
        <Group
          id="forge-main"
          orientation="horizontal"
          className="hidden flex-1 overflow-hidden xl:flex"
        >
          <Panel id="chat-panel" defaultSize={50} minSize={30}>
            <ChatColumn />
          </Panel>

          <Separator className="w-px outline-none">
            <ResizeHandle />
          </Separator>

          <Panel id="workspace-panel" defaultSize={50} minSize={25} maxSize={75}>
            <WorkspacePanel />
          </Panel>
        </Group>

        {/* Mobile / tablet: chat full-width, workspace as overlay */}
        <div className="flex flex-1 flex-col overflow-hidden xl:hidden">
          <ChatColumn />

          <AnimatePresence>
            {isWorkspaceOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm"
                  onClick={() => setWorkspaceOpen(false)}
                  aria-hidden="true"
                />
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="absolute inset-y-0 right-0 z-40 w-full max-w-lg border-l border-border bg-background shadow-2xl sm:max-w-xl"
                >
                  <WorkspacePanel />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
