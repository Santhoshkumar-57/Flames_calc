import { useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, Share2, Copy, Check, RotateCcw } from 'lucide-react'
import { RESULT_THEMES } from '../../data/resultContent.js'
import POPUPS from './popups/index.js'

/**
 * Themed result popup modal. Renders one of six themed popup components
 * inside a shared glass shell with actions.
 */
export default function ResultModal({ result, onClose, onShare, onCopy, copied, onRecalculate, open }) {
  const reduce = useReducedMotion()
  const panelRef = useRef(null)

  const theme = result ? RESULT_THEMES[result.resultKey] : null
  const Popup = result ? POPUPS[result.resultKey] : null

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()

    const focusables = () =>
      panelRef.current?.querySelectorAll('button:not([disabled])')
    const onTab = (e) => {
      if (e.key !== 'Tab') return
      const items = [...(focusables() ?? [])]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onTab)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('keydown', onTab)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && result && theme && Popup && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={theme.label}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="presentation"
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? { opacity: 0, y: 30 } : { opacity: 0, y: 80, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0, y: 30 } : { opacity: 0, y: 60, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="glass-strong gradient-border relative w-full max-w-md overflow-hidden rounded-[2rem] outline-none"
          >
            <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${theme.gradient}`} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close result"
              className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-slate-500 transition-colors hover:bg-white/20 hover:text-slate-700 dark:text-slate-300"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <Popup theme={theme} name1={result.name1} name2={result.name2} />

            <div className="relative z-10 flex items-center justify-center gap-2.5 border-t border-white/10 bg-white/5 px-6 py-4">
              <button
                type="button"
                onClick={onShare}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-white/20 dark:text-slate-200"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                Share
              </button>
              <button
                type="button"
                onClick={onCopy}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-white/20 dark:text-slate-200"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={onRecalculate}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-110"
                style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent}cc)` }}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Again
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
