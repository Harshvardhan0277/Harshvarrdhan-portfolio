import { motion, AnimatePresence } from 'framer-motion'

/**
 * Brief boot-sequence style loader shown while the page mounts.
 * Reinforces the "system diagnostics" visual language used in the hero.
 */
export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-base"
        >
          <div className="flex flex-col items-center gap-4 font-mono text-sm text-ink-secondary">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-accent"
            >
              <span className="text-lg font-semibold tracking-wide">HS</span>
              <span className="h-4 w-px bg-base-border" />
              <span>booting portfolio…</span>
            </motion.div>
            <div className="h-1 w-48 overflow-hidden rounded-full bg-base-surface">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-1/2 bg-accent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
