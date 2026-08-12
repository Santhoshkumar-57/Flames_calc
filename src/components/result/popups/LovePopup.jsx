import { motion, useReducedMotion } from 'framer-motion'
import PopupDecor from './PopupDecor.jsx'

export default function LovePopup({ theme, name1, name2 }) {
  const reduce = useReducedMotion()
  return (
    <div className="relative overflow-hidden rounded-[inherit]">
      <PopupDecor themeKey="love" />
      <div className="relative z-10 flex flex-col items-center px-6 pb-6 pt-10 text-center">
        <div className="relative mb-6">
          <motion.div
            initial={reduce ? { opacity: 0 } : { scale: 0 }}
            animate={{ scale: [0, 1.35, 1], opacity: 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 13 }}
            className="relative grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-rose-500 to-pink-600 text-6xl shadow-2xl shadow-rose-500/50"
          >
            <span className="animate-heart-beat">❤️</span>
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-rose-400/60"
              animate={reduce ? undefined : { scale: [1, 1.7], opacity: [0.8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex items-center gap-2 text-sm font-semibold"
          style={{ color: theme.accent }}
        >
          <span>{name1}</span>
          <span aria-hidden="true" className="text-lg">💘</span>
          <span>{name2}</span>
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-2 font-display text-2xl font-black sm:text-3xl"
        >
          {theme.title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300"
        >
          {theme.message}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="mt-4 max-w-sm text-xs italic text-slate-500 dark:text-slate-400"
        >
          {theme.detail}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-6 flex gap-2 text-2xl"
        >
          {theme.emoji.map((e, i) => (
            <motion.span
              key={i}
              animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
              transition={{ duration: 1, delay: i * 0.25, repeat: Infinity }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
