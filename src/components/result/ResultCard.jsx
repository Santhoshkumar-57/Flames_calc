import { motion, useReducedMotion } from 'framer-motion'
import { Share2, Copy, Check, RotateCcw, Heart, Sparkles, ChevronDown } from 'lucide-react'
import { RESULT_THEMES, WHEEL_COLORS, FLAMES_MEANINGS } from '../../data/resultContent.js'
import FlamesWheel from '../animation/FlamesWheel.jsx'

export default function ResultCard({ result, onShare, onCopy, copied, onRecalculate }) {
  const reduce = useReducedMotion()
  const theme = RESULT_THEMES[result.resultKey]
  const eliminated = result.data.rounds.map((r) => r.eliminated)

  return (
    <section id="result" aria-labelledby="result-heading" className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className="glass-strong gradient-border relative overflow-hidden rounded-[2.5rem]"
      >
        <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${theme.gradient}`} />
        <motion.div
          aria-hidden="true"
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full blur-[100px]"
          style={{ background: `${theme.accent}33` }}
          animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-2">
          <div className="flex flex-col items-center justify-center text-center lg:items-start lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ background: `${theme.accent}1f`, color: theme.accent }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {theme.tagline}
            </motion.span>

            <motion.h2
              id="result-heading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl font-black leading-tight sm:text-5xl"
            >
              <span style={{ color: theme.accent }}>{theme.label}</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            >
              <span className="rounded-xl bg-white/10 px-3 py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">{result.name1}</span>
              <Heart className="h-4 w-4" style={{ color: theme.accent }} aria-hidden="true" />
              <span className="rounded-xl bg-white/10 px-3 py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">{result.name2}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 flex flex-col gap-2 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
            >
              <p>{theme.message}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{theme.detail}</p>
            </motion.div>

            <motion.details
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-4 w-full rounded-2xl bg-white/5 p-4 text-sm text-slate-500 dark:text-slate-400"
              open
            >
              <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-widest text-slate-600 dark:text-slate-300">
                How the letters fell
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </summary>
              <p className="mt-3 font-grotesk text-xs leading-relaxed">
                {result.data.lengthA} + {result.data.lengthB} − 2 × {result.data.commonCount} ={' '}
                <span className="font-bold" style={{ color: theme.accent }}>{result.data.total}</span> steps.
                Eliminated: <span className="font-bold">{eliminated.join(' → ')}</span>, leaving{' '}
                <span className="font-bold" style={{ color: theme.accent }}>{theme.letter}</span> = {FLAMES_MEANINGS[theme.letter]}.
              </p>
            </motion.details>
          </div>

          <div className="flex flex-col items-center gap-6">
            <FlamesWheel eliminated={eliminated} result={theme.letter} colors={Object.values(WHEEL_COLORS)} />
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <motion.button
                type="button"
                onClick={onShare}
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-white/20 dark:text-slate-200"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                Share result
              </motion.button>
              <motion.button
                type="button"
                onClick={onCopy}
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-white/20 dark:text-slate-200"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                {copied ? 'Copied!' : 'Copy result'}
              </motion.button>
              <motion.button
                type="button"
                onClick={onRecalculate}
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-110"
                style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent}bb)` }}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Try another pair
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
