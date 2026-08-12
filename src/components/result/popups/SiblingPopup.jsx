import { motion, useReducedMotion } from 'framer-motion'
import PopupDecor from './PopupDecor.jsx'

export default function SiblingPopup({ theme, name1, name2 }) {
  const reduce = useReducedMotion()
  return (
    <div className="relative overflow-hidden rounded-[inherit]">
      <PopupDecor themeKey="siblings" />
      <div className="relative z-10 flex flex-col items-center px-6 pb-6 pt-10 text-center">
        <div className="relative mb-6 flex h-32 items-end gap-6">
          {['🟣', '🟦'].map((balloon, i) => (
            <motion.div
              key={i}
              initial={reduce ? { opacity: 0 } : { y: 90, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 140, damping: 12, delay: i * 0.12 }}
              className="flex flex-col items-center"
            >
              <motion.span
                animate={reduce ? undefined : { y: [0, -10, 0], x: [0, i ? -5 : 5, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                className="grid h-16 w-14 place-items-center rounded-[50%] text-2xl shadow-lg"
                style={{
                  background: i ? 'linear-gradient(160deg,#0ea5e9,#38bdf8)' : 'linear-gradient(160deg,#8b5cf6,#a78bfa)',
                }}
              >
                {i ? '🐥' : '🐶'}
              </motion.span>
              <span className="mt-1 h-4 w-0.5 bg-slate-400/50" aria-hidden="true" />
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 10 }}
            className="absolute inset-x-0 -top-2 text-center text-3xl"
          >
            🍿
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm font-semibold text-teal-500"
        >
          {name1} + {name2} = chaos (the good kind)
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
