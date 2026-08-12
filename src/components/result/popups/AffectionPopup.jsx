import { motion, useReducedMotion } from 'framer-motion'
import PopupDecor from './PopupDecor.jsx'

export default function AffectionPopup({ theme, name1, name2 }) {
  const reduce = useReducedMotion()
  return (
    <div className="relative overflow-hidden rounded-[inherit]">
      <PopupDecor themeKey="affection" />
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-6 h-44 w-44 -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: 'rgba(251,191,36,0.25)' }}
        animate={reduce ? undefined : { scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <div className="relative z-10 flex flex-col items-center px-6 pb-6 pt-10 text-center">
        <motion.div
          initial={reduce ? { opacity: 0 } : { y: -30, opacity: 0, rotate: -12 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 150, damping: 12 }}
          className="mb-6 grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 text-5xl shadow-xl shadow-amber-400/40"
        >
          <span style={{ display: 'inline-block' }} className={reduce ? '' : 'animate-heart-beat'}>🧸</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="rounded-full px-4 py-1 text-xs font-semibold tracking-widest"
          style={{ background: 'rgba(251,191,36,0.14)', color: theme.accent }}
        >
          A LITTLE SOMETHING SPECIAL
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-3 font-display text-2xl font-black sm:text-3xl"
        >
          {theme.title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300"
        >
          {theme.message}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-600 dark:text-slate-300">{name1}</span>
          <span aria-hidden="true">💛</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-600 dark:text-slate-300">{name2}</span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95 }}
          className="mt-4 max-w-sm text-xs italic text-slate-500 dark:text-slate-400"
        >
          {theme.detail}
        </motion.p>
      </div>
    </div>
  )
}
