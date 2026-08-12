import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Trash2, Trash, History, Heart } from 'lucide-react'
import { RESULT_THEMES } from '../../data/resultContent.js'

export default function HistoryPanel({ entries, onSelect, onDelete, onClear, open, onClose }) {
  const reduce = useReducedMotion()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-heading"
        >
          <motion.div
            role="presentation"
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? { opacity: 0, y: 20 } : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0, y: 20 } : { opacity: 0, y: 40 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
            className="glass-strong gradient-border flex max-h-[80vh] w-full max-w-lg flex-col overflow-hidden rounded-[1.75rem]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg shadow-rose-500/30">
                  <History className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="history-heading" className="font-display text-lg font-bold text-slate-800 dark:text-white">
                    Calculation history
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Stored only on this device</p>
                </div>
              </div>
              {entries.length > 0 && (
                <button
                  type="button"
                  onClick={onClear}
                  className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-red-500 transition-colors hover:bg-red-500/10"
                >
                  <Trash className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear all
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {entries.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-12 text-center">
                  <Heart className="h-8 w-8 text-slate-500/40" aria-hidden="true" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No readings yet. Calculate your first FLAMES to see it here.
                  </p>
                </div>
              ) : (
                <ul className="flex flex-col gap-2.5">
                  {entries.map((entry, i) => {
                    const theme = RESULT_THEMES[entry.resultKey]
                    return (
                      <motion.li
                        key={entry.id}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="group flex items-center gap-3 rounded-2xl bg-white/5 p-3 transition-colors hover:bg-white/10"
                      >
                        <button
                          type="button"
                          onClick={() => onSelect(entry.name1, entry.name2)}
                          className="flex flex-1 items-center gap-3 text-left"
                          aria-label={`Re-run ${entry.name1} + ${entry.name2}`}
                        >
                          <span
                            aria-hidden="true"
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-lg font-black"
                            style={{ background: `${theme.accent}1f`, color: theme.accent }}
                          >
                            {theme.letter}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
                              {entry.name1} <span aria-hidden="true">+</span> {entry.name2}
                            </span>
                            <span className="block text-xs" style={{ color: theme.accent }}>
                              {theme.label}
                            </span>
                          </span>
                        </button>
                        <span className="shrink-0 text-[10px] text-slate-500/70 dark:text-slate-500">{entry.when}</span>
                        <button
                          type="button"
                          onClick={() => onDelete(entry.id)}
                          aria-label={`Delete ${entry.name1} + ${entry.name2} from history`}
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-500 opacity-60 transition-opacity hover:bg-red-500/10 hover:text-red-500 group-hover:opacity-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </motion.li>
                    )
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
