import { motion, useReducedMotion } from 'framer-motion'
import { Flame, Moon, Sun, History } from 'lucide-react'

export default function Navbar({ theme, onToggleTheme, onOpenHistory, hasHistory }) {
  const reduce = useReducedMotion()

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-40"
    >
      <nav className="mx-auto mt-3 flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="glass-strong gradient-border flex items-center gap-2.5 rounded-2xl px-4 py-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 shadow-lg shadow-orange-500/30">
            <Flame className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-800 dark:text-white">
            FLAMES
          </span>
          <span className="hidden rounded-full bg-orange-500/15 px-2 py-0.5 font-grotesk text-[10px] font-semibold tracking-widest text-orange-500 sm:inline">
            DESTINY
          </span>
        </div>

        <div className="flex items-center gap-2">
          {hasHistory && (
            <motion.button
              type="button"
              onClick={onOpenHistory}
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.95 }}
              aria-label="Open calculation history"
              className="glass flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:text-orange-500 dark:text-slate-200"
            >
              <History className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">History</span>
            </motion.button>
          )}
          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={reduce ? undefined : { scale: 0.9, rotate: 20 }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="glass grid h-11 w-11 place-items-center rounded-xl text-slate-700 transition-colors hover:text-orange-500 dark:text-slate-200"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </nav>
    </motion.header>
  )
}
