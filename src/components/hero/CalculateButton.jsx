import { motion, useReducedMotion } from 'framer-motion'
import { Flame, Sparkles } from 'lucide-react'

export default function CalculateButton({ onClick, disabled, loading = false, label = 'Calculate FLAMES' }) {
  const reduce = useReducedMotion()

  return (
    <motion.button
      type="submit"
      onClick={onClick}
      disabled={disabled || loading}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.5 }}
      whileHover={reduce || disabled ? undefined : { scale: 1.04, y: -2 }}
      whileTap={reduce || disabled ? undefined : { scale: 0.96 }}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 px-8 py-4 font-display text-lg font-bold tracking-wide text-white shadow-2xl shadow-rose-500/40 transition-all animate-pulse-glow ${
        disabled ? 'cursor-not-allowed opacity-50 shadow-none' : ''
      }`}
      style={{ '--glow-color': 'rgba(244, 63, 94, 0.55)' }}
      aria-label={label}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative flex items-center justify-center gap-2.5">
        {loading ? (
          <motion.span
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
          >
            <Flame className="h-5 w-5" />
          </motion.span>
        ) : (
          <Flame className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" aria-hidden="true" />
        )}
        {loading ? 'Reading the stars…' : label}
        {!loading && <Sparkles className="h-4 w-4 text-yellow-200" aria-hidden="true" />}
      </span>
    </motion.button>
  )
}
