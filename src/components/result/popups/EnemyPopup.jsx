import { motion, useReducedMotion } from 'framer-motion'
import PopupDecor from './PopupDecor.jsx'

export default function EnemyPopup({ theme, name1, name2 }) {
  const reduce = useReducedMotion()
  return (
    <div className="relative overflow-hidden rounded-[inherit]">
      <PopupDecor themeKey="enemies" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        animate={reduce ? undefined : { opacity: [0, 0.9, 0] }}
        transition={{ duration: 0.5, times: [0, 0.5, 1], delay: 0.7 }}
        style={{ background: 'radial-gradient(circle, rgba(239,68,68,0.4), transparent 70%)' }}
      />
      <div className="relative z-10 flex flex-col items-center px-6 pb-6 pt-10 text-center">
        <motion.div
          initial={reduce ? { opacity: 0 } : { scale: 2.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 17 }}
          className="mb-6 flex items-center gap-4"
        >
          <motion.span
            animate={reduce ? undefined : { rotate: [-6, 6, -6] }}
            transition={{ duration: 0.9, repeat: Infinity }}
            className="grid h-20 w-20 place-items-center rounded-full border-2 border-red-500/50 bg-gradient-to-br from-red-500 to-rose-700 text-4xl shadow-xl shadow-red-500/40"
          >
            🧌
          </motion.span>
          <motion.div
            animate={reduce ? undefined : { scale: [1, 1.3, 1] }}
            transition={{ duration: 0.7, repeat: Infinity }}
            className="font-display text-3xl font-black text-red-500"
          >
            VS
          </motion.div>
          <motion.span
            animate={reduce ? undefined : { rotate: [6, -6, 6] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: 0.1 }}
            className="grid h-20 w-20 place-items-center rounded-full border-2 border-rose-500/50 bg-gradient-to-br from-rose-600 to-red-800 text-4xl shadow-xl shadow-rose-500/40"
          >
            👿
          </motion.span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-2 font-grotesk text-sm font-bold tracking-widest text-red-500"
        >
          <span className="rounded-lg bg-red-500/10 px-3 py-1">{name1}</span>
          <span aria-hidden="true">⚡</span>
          <span className="rounded-lg bg-red-500/10 px-3 py-1">{name2}</span>
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-3 font-display text-2xl font-black sm:text-3xl"
        >
          {theme.title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300"
        >
          {theme.message}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-4 max-w-sm text-xs italic text-slate-500 dark:text-slate-400"
        >
          {theme.detail}
        </motion.p>
      </div>
    </div>
  )
}
