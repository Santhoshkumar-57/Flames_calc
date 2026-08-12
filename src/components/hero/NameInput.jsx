import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function NameInput({
  label,
  placeholder = 'Enter a name',
  value,
  onChange,
  error,
  onKeyDown,
  accent = 'from-orange-400 to-rose-500',
  icon,
}) {
  const id = useId()
  const reduce = useReducedMotion()

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="mb-2 flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-slate-600 dark:text-slate-300"
      >
        <span className={`grid h-6 w-6 place-items-center rounded-lg bg-gradient-to-br text-white shadow ${accent}`}>
          {icon}
        </span>
        {label}
      </label>
      <motion.div
        whileTap={reduce ? undefined : { scale: 0.99 }}
        className={`group relative ${error ? 'animate-pulse' : ''}`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-0.5 rounded-2xl opacity-0 blur-sm transition-opacity duration-300 group-focus-within:opacity-100 ${error ? 'opacity-100' : ''}`}
          style={{
            background: error
              ? 'linear-gradient(90deg, #ef4444, #f97316)'
              : 'linear-gradient(120deg, #fb923c, #f43f5e, #a855f7)',
          }}
        />
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck="false"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`glass-strong relative w-full rounded-2xl px-5 py-4 font-display text-lg font-medium tracking-wide text-slate-800 outline-none transition-colors placeholder:text-slate-400/60 dark:text-white dark:placeholder:text-slate-500 ${
            error
              ? 'border-red-500/70 focus:border-red-500'
              : 'border-transparent focus:border-orange-400/60'
          }`}
        />
      </motion.div>
      <div className="mt-1.5 min-h-5">
        {error ? (
          <p id={`${id}-error`} role="alert" className="text-xs font-medium text-red-500 dark:text-red-400">
            {error}
          </p>
        ) : (
          <p className="text-xs text-slate-400/80 dark:text-slate-500">
            {label === 'Your Name' ? 'First player' : 'Second player'}
          </p>
        )}
      </div>
    </div>
  )
}
