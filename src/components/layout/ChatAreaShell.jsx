import { motion } from 'framer-motion'
import { MessageSquare } from 'lucide-react'
import { EmptyState } from '@/components/feedback'

export function ChatAreaShell() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.1 }}
        className="flex flex-1 flex-col overflow-y-auto"
      >
        <EmptyState
          icon={MessageSquare}
          title="Start building something amazing"
          description="Describe the app you want to create in the prompt box below. ForgeAI will generate it for you."
          className="flex-1"
        />
      </motion.div>
    </div>
  )
}
