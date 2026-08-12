import { motion, useReducedMotion } from 'framer-motion'
import PopupDecor from './PopupDecor.jsx'

export default function FriendPopup({ theme, name1, name2 }) {
  const reduce = useReducedMotion()
  return (
    <div className="relative overflow-hidden rounded-[inherit]">
      <PopupDecor themeKey="friends" />
      <div className="relative z-10 flex flex-col items-center px-6 pb-6 pt-10 text-center">
        <div className="mb-6 flex items-center gap-3">
          <motion.div
            initial={reduce ? { opacity: 0 } : { x: -80, opacity: 0, rotate: -20 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            className="grid h-20 w-20 place-items-center rounded-3xl border border-amber-400/40 bg-gradient-to-br from-amber-400 to-orange-500 text-4xl shadow-xl shadow-amber-500/30"
          >
            😎
          </motion.div>
          <motion.div
            initial={reduce ? { opacity: 0 } : { x: 80, opacity: 0, rotate: 20 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.08 }}
            className="grid h-20 w-20 place-items-center rounded-3xl border border-orange-400/40 bg-gradient-to-br from-orange-500 to-yellow-500 text-4xl shadow-xl shadow-orange-500/30"
          >
            🤙
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-sm font-semibold uppercase tracking-[0.25em]"
          style={{ color: theme.accent }}
        >
          {name1} · {name2}
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-2 font-display text-2xl font-black sm:text-3xl"
        >
          {theme.title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300"
        >
          {theme.message}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-4 max-w-sm text-xs italic text-slate-500 dark:text-slate-400"
        >
          {theme.detail}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: 'spring', stiffness: 200, damping: 12 }}
          className="mt-6 flex items-center gap-1.5"
        >
          {theme.emoji.map((e, i) => (
            <motion.span
              key={i}
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 1.6, delay: i * 0.2, repeat: Infinity }}
              className="text-2xl"
            >
              {e}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
