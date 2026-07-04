import { motion, AnimatePresence } from 'framer-motion'
import { Tabs } from '@/components/ui'
import { WORKSPACE_TABS } from '@/constants/layout'
import { useWorkspaceStore } from '@/store/workspace.store'
import { PreviewTab } from './tabs/PreviewTab'
import { FilesTab } from './tabs/FilesTab'
import { CodeTab } from './tabs/CodeTab'
import { ConsoleTab } from './tabs/ConsoleTab'

const TAB_CONTENT = {
  preview: PreviewTab,
  files: FilesTab,
  code: CodeTab,
  console: ConsoleTab,
}

export function WorkspacePanel() {
  const { activeTab, setActiveTab } = useWorkspaceStore()
  const ActiveContent = TAB_CONTENT[activeTab] ?? PreviewTab

  return (
    <div className="flex h-full flex-col bg-surface">
      <Tabs tabs={WORKSPACE_TABS} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 overflow-auto"
          >
            <ActiveContent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
