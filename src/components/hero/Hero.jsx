import { motion, useReducedMotion } from 'framer-motion'
import { User, Users, ArrowLeftRight, Dices, Heart } from 'lucide-react'
import NameInput from './NameInput.jsx'
import CalculateButton from './CalculateButton.jsx'

const FLAME_LETTERS = ['F', 'L', 'A', 'M', 'E', 'S']
const LETTER_COLORS = ['#f59e0b', '#f43f5e', '#fbbf24', '#a855f7', '#ef4444', '#14b8a6']

export default function Hero({
  name1,
  name2,
  errors,
  onName1Change,
  onName2Change,
  onSwap,
  onShuffle,
  onSubmit,
  loading,
  canSubmit,
  autoFilled,
}) {
  const reduce = useReducedMotion()

  return (
    <section className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col items-center justify-center px-4 py-24 sm:px-6">
      {/* Floating FLAMES letters backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-[0.06]">
        <div className="flex select-none gap-2 font-display text-[9rem] font-black tracking-tighter sm:gap-4 sm:text-[12rem]">
          {FLAME_LETTERS.map((l, i) => (
            <motion.span
              key={l}
              initial={{ y: 0, rotate: 0 }}
              animate={reduce ? undefined : { y: [0, -14, 0], rotate: [0, i % 2 ? 6 : -6, 0] }}
              transition={{ duration: 3.6 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ color: LETTER_COLORS[i] }}
            >
              {l}
            </motion.span>
          ))}
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-grotesk text-xs font-semibold tracking-[0.2em] text-orange-500"
      >
        <Heart className="h-3.5 w-3.5 animate-heart-beat text-rose-500" aria-hidden="true" />
        FATE · COMPATIBILITY · DESTINY
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-center font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
      >
        <span className="text-slate-800 dark:text-white">Find your</span>
        <br />
        <span className="text-gradient animate-shimmer">FLAMES</span>
        <span className="text-slate-800 dark:text-white"> destiny</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-6 max-w-xl text-center text-base leading-relaxed text-slate-500 sm:text-lg dark:text-slate-400"
      >
        Enter two names and let the cosmic flame decide. Friends, Love, Affection, Marriage,
        Enemies or Siblings — the letters will speak.
      </motion.p>

      {/* Inputs */}
      <div className="mt-12 w-full">
        <div className="relative flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="w-full sm:w-1/2"
          >
            <NameInput
              label="Your Name"
              placeholder="e.g. Sara"
              value={name1}
              onChange={onName1Change}
              onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
              error={errors.name1}
              icon={<User className="h-3.5 w-3.5" aria-hidden="true" />}
              accent="from-orange-500 to-rose-500"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="z-10 flex items-center gap-2 sm:flex-col sm:pt-9"
          >
            <span
              aria-hidden="true"
              className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-rose-500 to-pink-500 text-lg shadow-lg shadow-rose-500/40"
            >
              <Heart className="h-4 w-4 animate-heart-beat fill-white text-white" />
            </span>
            <motion.button
              type="button"
              onClick={onSwap}
              whileHover={reduce ? undefined : { rotate: 180 }}
              whileTap={reduce ? undefined : { scale: 0.85 }}
              aria-label="Swap names"
              className="glass grid h-8 w-8 place-items-center rounded-full text-slate-600 transition-colors hover:text-orange-500 dark:text-slate-300"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full sm:w-1/2"
          >
            <NameInput
              label="Crush's Name"
              placeholder="e.g. Ari"
              value={name2}
              onChange={onName2Change}
              onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
              error={errors.name2}
              icon={<Users className="h-3.5 w-3.5" aria-hidden="true" />}
              accent="from-violet-500 to-fuchsia-500"
            />
          </motion.div>
        </div>

        {autoFilled && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400"
          >
            Names restored from a shared link — hit calculate to reveal the result.
          </motion.p>
        )}

        <div className="mt-8 flex flex-col items-center gap-4">
          <CalculateButton onClick={onSubmit} disabled={!canSubmit} loading={loading} />
          <motion.button
            type="button"
            onClick={onShuffle}
            whileHover={reduce ? undefined : { scale: 1.06, rotate: -6 }}
            whileTap={reduce ? undefined : { scale: 0.9 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-500 transition-colors hover:text-orange-500 dark:text-slate-400"
          >
            <Dices className="h-4 w-4" aria-hidden="true" />
            Surprise me with random names
          </motion.button>
          <p className="text-xs text-slate-400/70 dark:text-slate-500">Press Enter ↵ in any field to calculate</p>
        </div>
      </div>
    </section>
  )
}
