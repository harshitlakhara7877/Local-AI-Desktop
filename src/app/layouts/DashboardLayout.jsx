import { useCallback } from 'react'
import { Group, Panel, Separator } from 'react-resizable-panels'
import { AnimatePresence, motion } from 'framer-motion'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopNav } from '@/components/layout/TopNav'
import { ChatPanel } from '@/features/chat'
import { WorkspacePanel } from '@/features/workspace'
import { useSidebarStore } from '@/store/sidebar.store'
import { useWorkspaceStore } from '@/store/workspace.store'
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut'

function ChatColumn() {
  return (
    <div className="flex h-full min-w-0 flex-col">
      <TopNav />
      <ChatPanel />
    </div>
  )
}

export function DashboardLayout() {
  const { toggle } = useSidebarStore()
  const { isWorkspaceOpen, setWorkspaceOpen } = useWorkspaceStore()

  const handleToggleSidebar = useCallback(() => toggle(), [toggle])
  useKeyboardShortcut('mod+b', handleToggleSidebar)

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <Sidebar />

      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Desktop: resizable split view */}
        <Group
          id="forge-main"
          orientation="horizontal"
          className="hidden flex-1 overflow-hidden xl:flex"
        >
          <Panel id="chat-panel" defaultSize={55} minSize={30}>
            <ChatColumn />
          </Panel>

          <Separator className="w-px bg-border transition-colors hover:bg-accent/50 active:bg-accent" />

          <Panel id="workspace-panel" defaultSize={45} minSize={25} maxSize={70}>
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
                  className="absolute inset-0 z-30 bg-black/40 backdrop-blur-sm"
                  onClick={() => setWorkspaceOpen(false)}
                  aria-hidden="true"
                />
                <motion.div
                  initial={{ opacity: 0, x: '100%' }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: '100%' }}
                  transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-y-0 right-0 z-40 w-full max-w-lg border-l border-border shadow-2xl sm:max-w-xl"
                >
                  <WorkspacePanel />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
