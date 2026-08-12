import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, Link2, Check, Share2, FileText, RefreshCw } from 'lucide-react'
import { useNativeShare } from '../../hooks/useShare.js'

export default function ShareModal({
  open,
  onClose,
  url,
  summary,
  copied,
  onCopyLink,
  onCopySummary,
}) {
  const reduce = useReducedMotion()
  const { canShare, share } = useNativeShare()

  const nativeShare = async () => {
    const ok = await share({ title: 'My FLAMES result', text: summary, url })
    if (ok) onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-heading"
        >
          <motion.div
            role="presentation"
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? { opacity: 0, y: 20 } : { opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0, y: 20 } : { opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="glass-strong gradient-border relative w-full max-w-md rounded-[1.75rem] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close share dialog"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-slate-500 transition-colors hover:bg-white/20 dark:text-slate-300"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg shadow-rose-500/30">
                <Share2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 id="share-heading" className="font-display text-xl font-bold text-slate-800 dark:text-white">
                  Share your destiny
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Send the result to someone special</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {canShare && (
                <motion.button
                  type="button"
                  onClick={nativeShare}
                  whileHover={reduce ? undefined : { y: -2 }}
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 px-5 py-3.5 font-display text-sm font-bold text-white shadow-lg shadow-rose-500/30"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Share via device
                </motion.button>
              )}

              <button
                type="button"
                onClick={onCopySummary}
                className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-white/20 dark:text-slate-200"
              >
                {copied === 'summary' ? (
                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <FileText className="h-4 w-4" aria-hidden="true" />
                )}
                {copied === 'summary' ? 'Summary copied!' : 'Copy result summary'}
              </button>

              <button
                type="button"
                onClick={onCopyLink}
                className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-white/20 dark:text-slate-200"
              >
                {copied === 'link' ? (
                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Link2 className="h-4 w-4" aria-hidden="true" />
                )}
                {copied === 'link' ? 'Link copied!' : 'Copy share link'}
              </button>
            </div>

            <div className="mt-6 rounded-2xl bg-white/5 p-3.5">
              <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                How sharing works
              </p>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                The share link remembers the two names — anyone who opens it can re-run the exact same FLAMES reading.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
