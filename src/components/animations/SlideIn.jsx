import { motion } from 'framer-motion'

export function SlideIn({ children, direction = 'left', className }) {
  const offset = direction === 'left' ? -16 : direction === 'right' ? 16 : 0
  const y = direction === 'up' ? 16 : direction === 'down' ? -16 : 0

  return (
    <motion.div
      initial={{ opacity: 0, x: offset, y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
