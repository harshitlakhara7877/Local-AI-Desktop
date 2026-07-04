import { motion } from 'framer-motion'

export function ThinkingIndicator({ status }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex items-center gap-3 px-4 py-3"
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-muted">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="h-4 w-4 rounded-full border-2 border-accent border-t-transparent"
        />
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">Thinking</p>
        {status && (
          <motion.p
            key={status}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-muted-foreground"
          >
            {status}
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}
