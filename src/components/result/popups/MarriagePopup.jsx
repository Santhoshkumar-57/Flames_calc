import { motion, useReducedMotion } from 'framer-motion'
import PopupDecor from './PopupDecor.jsx'

export default function MarriagePopup({ theme, name1, name2 }) {
  const reduce = useReducedMotion()
  return (
    <div className="relative overflow-hidden rounded-[inherit]">
      <PopupDecor themeKey="marriage" />
      <div className="relative z-10 flex flex-col items-center px-6 pb-6 pt-10 text-center">
        <div className="relative mb-7 h-28 w-44">
          <motion.div
            initial={reduce ? { opacity: 0 } : { x: -70, y: 30, opacity: 0, rotate: -25 }}
            animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="absolute left-6 top-0 grid h-14 w-14 place-items-center rounded-full border-2 border-fuchsia-300/70 bg-gradient-to-br from-violet-500 to-purple-600 text-2xl shadow-lg shadow-violet-500/40"
          >
            💍
          </motion.div>
          <motion.div
            initial={reduce ? { opacity: 0 } : { x: 70, y: 30, opacity: 0, rotate: 25 }}
            animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.12 }}
            className="absolute right-6 top-0 grid h-14 w-14 place-items-center rounded-full border-2 border-violet-300/70 bg-gradient-to-br from-fuchsia-500 to-purple-600 text-2xl shadow-lg shadow-fuchsia-500/40"
          >
            💒
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.55, type: 'spring', stiffness: 260, damping: 12 }}
            className="absolute inset-x-0 top-9 text-center"
          >
            <span className="text-3xl drop-shadow">💞</span>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300"
        >
          <span>{name1}</span>
          <motion.span
            aria-hidden="true"
            animate={reduce ? undefined : { rotate: [0, 20, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="text-violet-400"
          >
            💍
          </motion.span>
          <span>{name2}</span>
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-2 font-display text-2xl font-black sm:text-3xl"
        >
          {theme.title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300"
        >
          {theme.message}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-4 max-w-sm text-xs italic text-slate-500 dark:text-slate-400"
        >
          {theme.detail}
        </motion.p>
      </div>
    </div>
  )
}
