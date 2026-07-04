import { useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Clock } from 'lucide-react'
import { cn } from '@/utils/cn'
import { useSidebarStore } from '@/store/sidebar.store'
import { useWorkspaceStore } from '@/store/workspace.store'
import { useChatStore } from '@/features/chat/store/chat.store'
import { useSidebarProjects } from '@/features/history'
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut'
import { SIDEBAR_WIDTH } from '@/constants/layout'
import { SidebarLogo } from './SidebarLogo'
import { SidebarNavItem } from './SidebarNavItem'
import { SidebarSearch } from './SidebarSearch'
import { SidebarProjectList } from './SidebarProjectList'
import { SidebarFooter } from './SidebarFooter'

export function Sidebar() {
  const scrollRef = useRef(null)
  const {
    isCollapsed,
    isMobileOpen,
    activeNavId,
    activeProjectId,
    searchQuery,
    isSearchFocused,
    toggle,
    setCollapsed,
    setMobileOpen,
    setActiveNavId,
    setActiveProjectId,
    setSearchQuery,
    setSearchFocused,
  } = useSidebarStore()

  const { setCurrentProject } = useWorkspaceStore()
  const { pinned, recent, history, hasResults } = useSidebarProjects(searchQuery)

  const width = isCollapsed ? SIDEBAR_WIDTH.collapsed : SIDEBAR_WIDTH.expanded

  const handleNewChat = useCallback(() => {
    setActiveNavId('new-chat')
    setActiveProjectId(null)
    setCurrentProject(null)
    useChatStore.getState().resetConversation()
    setMobileOpen(false)
  }, [setActiveNavId, setActiveProjectId, setCurrentProject, setMobileOpen])

  const handleSelectProject = useCallback(
    (projectId) => {
      const all = [...pinned, ...recent, ...history]
      const project = all.find((p) => p.id === projectId)
      if (project) {
        setActiveProjectId(projectId)
        setActiveNavId(null)
        setCurrentProject({ id: project.id, name: project.name })
      }
      setMobileOpen(false)
    },
    [pinned, recent, history, setActiveProjectId, setActiveNavId, setCurrentProject, setMobileOpen],
  )

  const handleSearchFocus = useCallback(() => {
    if (isCollapsed) setCollapsed(false)
    setSearchFocused(true)
    setActiveNavId('search')
  }, [isCollapsed, setCollapsed, setSearchFocused, setActiveNavId])

  const handleScrollToHistory = useCallback(() => {
    setActiveNavId('history')
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [setActiveNavId])

  useKeyboardShortcut('mod+/', () => {
    if (isCollapsed) setCollapsed(false)
    setSearchFocused(true)
  })

  return (
    <>
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ width }}
        transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
        aria-label="Main navigation"
        className={cn(
          'relative z-50 flex h-full shrink-0 flex-col border-r border-border bg-surface transition-transform duration-200 ease-out',
          'max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:shadow-2xl',
          !isMobileOpen && 'max-lg:-translate-x-full',
          isMobileOpen && 'max-lg:translate-x-0',
        )}
      >
        <SidebarLogo isCollapsed={isCollapsed} />

        {/* Primary actions */}
        <div className="shrink-0 space-y-1 p-2">
          <SidebarNavItem
            id="new-chat"
            label="New Chat"
            icon={Plus}
            isActive={activeNavId === 'new-chat'}
            isCollapsed={isCollapsed}
            onClick={handleNewChat}
            variant="primary"
          />

          <SidebarSearch
            isCollapsed={isCollapsed}
            query={searchQuery}
            onChange={setSearchQuery}
            isFocused={isSearchFocused}
            onFocus={handleSearchFocus}
            onBlur={() => setSearchFocused(false)}
            onClear={() => setSearchQuery('')}
          />

          {!isCollapsed && (
            <SidebarNavItem
              id="history"
              label="History"
              icon={Clock}
              isActive={activeNavId === 'history'}
              isCollapsed={false}
              onClick={handleScrollToHistory}
            />
          )}
        </div>

        {/* Scrollable project lists */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden py-2 scrollbar-thin"
          role="region"
          aria-label="Projects"
        >
          <SidebarProjectList
            pinned={pinned}
            recent={recent}
            history={history}
            hasResults={hasResults}
            isCollapsed={isCollapsed}
            activeProjectId={activeProjectId}
            searchQuery={searchQuery}
            onSelectProject={handleSelectProject}
          />
        </div>

        <SidebarFooter
          isCollapsed={isCollapsed}
          activeNavId={activeNavId}
          onNavClick={setActiveNavId}
          onToggleCollapse={toggle}
        />
      </motion.aside>
    </>
  )
}
