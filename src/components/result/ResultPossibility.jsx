import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Compass, Waypoints, ArrowRight, Info } from 'lucide-react'
import { RESULT_THEMES, FLAMES_MEANINGS } from '../../data/resultContent.js'
import PopupDecor from '../result/popups/PopupDecor.jsx'

const RING_SIZE = 220
const RING_STROKE = 14
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2
const RING_CIRC = 2 * Math.PI * RING_RADIUS

function Explanation({ data, theme }) {
  const { total, commonCount, possibilities } = data
  const { ways, percentage } = possibilities

  let text
  if (total <= 0) {
    text = `Based on the elimination possibilities for these names, ${theme.label} has a ${percentage}% estimated possibility. Your names match letter-for-letter, so the wheel never really turns (count = ${total}) — this single outcome is the only one the calculation can produce.`
  } else {
    text = `Based on the elimination possibilities for these names, ${theme.label} has a ${percentage}% estimated possibility. Of the ${total} possible counts (from 1 to ${total}) the wheel could have used, ${ways} ${ways === 1 ? 'lands' : 'land'} on ${theme.label}.`
  }
  return <p className="text-sm leading-relaxed">{text}</p>
}

export default function ResultPossibility({ result }) {
  const reduce = useReducedMotion()
  const theme = RESULT_THEMES[result.resultKey]
  const { data } = result
  const { rounds, possibilities, result: letter } = data
  const eliminated = rounds.map((r) => r.eliminated)
  const originalOrder = Object.keys(FLAMES_MEANINGS)
  const gradientId = useId().replace(/:/g, '')

  const { percentage } = possibilities
  const offset = RING_CIRC * (1 - percentage / 100)

  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      aria-labelledby="possibility-heading"
      className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-4 pt-8 sm:px-6"
    >
      <motion.div style={{ perspective: 1200 }} whileHover={reduce ? undefined : { y: -4 }} className="relative">
        <motion.div
          animate={reduce ? undefined : { rotateX: [0, 3, 0], rotateY: [0, -3, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="glass-strong gradient-border relative overflow-hidden rounded-[2.5rem]"
        >
          <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${theme.gradient}`} />
          <PopupDecor themeKey={result.resultKey} intensity={0.5} />

          <div className="relative z-10 p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 place-items-center rounded-2xl text-white shadow-lg"
                style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}99)` }}
              >
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h2 id="possibility-heading" className="font-display text-xl font-bold text-slate-800 dark:text-white">
                  Result Possibility
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">How likely this fate is among the possible outcomes</p>
              </div>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
              {/* Animated percentage ring */}
              <div className="mx-auto flex flex-col items-center">
                <div className="relative">
                  <motion.div
                    animate={reduce ? undefined : { y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative"
                  >
                    <svg width={RING_SIZE} height={RING_SIZE} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`} aria-hidden="true" className="-rotate-90">
                      <defs>
                        <linearGradient id={`pg-${gradientId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={theme.accent} />
                          <stop offset="100%" stopColor={`${theme.accent}88`} />
                        </linearGradient>
                      </defs>
                      <circle cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_RADIUS} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={RING_STROKE} />
                      <motion.circle
                        cx={RING_SIZE / 2}
                        cy={RING_SIZE / 2}
                        r={RING_RADIUS}
                        fill="none"
                        stroke={`url(#pg-${gradientId})`}
                        strokeWidth={RING_STROKE}
                        strokeLinecap="round"
                        strokeDasharray={RING_CIRC}
                        initial={{ strokeDashoffset: RING_CIRC }}
                        whileInView={{ strokeDashoffset: offset }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.25 }}
                        style={{ filter: `drop-shadow(0 0 12px ${theme.accent})` }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.span
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7, type: 'spring', stiffness: 180, damping: 14 }}
                        className="font-display text-6xl font-black sm:text-7xl"
                        style={{ color: theme.accent, textShadow: `0 0 30px ${theme.accent}66` }}
                      >
                        {percentage}%
                      </motion.span>
                      <span className="font-grotesk text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">
                        Possibility
                      </span>
                    </div>
                  </motion.div>
                </div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="mt-5 text-center font-display text-xl font-bold text-slate-800 dark:text-white"
                >
                  <span style={{ color: theme.accent }}>{theme.label}</span>
                  <span className="text-slate-500 dark:text-slate-400"> — </span>
                  <span>{percentage}% Possibility</span>
                </motion.p>
              </div>

              {/* Highlighted result + path */}
              <div className="flex flex-col items-center lg:items-start">
                <motion.div
                  initial={reduce ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.15 }}
                  className="flex flex-col items-center lg:items-start"
                >
                  <motion.div
                    animate={reduce ? undefined : { scale: [1, 1.07, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    className={`relative grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br text-white ${theme.glow}`}
                    style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}bb)` }}
                  >
                    <span className="font-display text-5xl font-black drop-shadow-lg">{letter}</span>
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border-2"
                      style={{ borderColor: theme.accent }}
                      animate={reduce ? undefined : { scale: [1, 1.5], opacity: [0.8, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                    />
                  </motion.div>
                  <p className="mt-3 text-center font-display text-sm font-bold lg:text-left" style={{ color: theme.accent }}>
                    {theme.label}
                  </p>
                  <p className="font-grotesk text-[10px] uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                    {FLAMES_MEANINGS[letter]}
                  </p>
                </motion.div>

                <div className="mt-8 w-full">
                  <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    <Waypoints className="h-4 w-4" aria-hidden="true" />
                    The path this calculation took
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {eliminated.map((el, i) => (
                      <motion.div
                        key={el}
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + i * 0.12, type: 'spring', stiffness: 260, damping: 16 }}
                        className="flex items-center gap-2"
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 font-display text-lg font-bold text-slate-500 line-through decoration-red-500/70 decoration-2 dark:text-slate-500">
                          {el}
                        </span>
                        {i < eliminated.length - 1 && <ArrowRight className="h-4 w-4 text-slate-500/50" aria-hidden="true" />}
                      </motion.div>
                    ))}
                    <ArrowRight className="h-4 w-4 text-slate-500/50" aria-hidden="true" />
                    <motion.span
                      initial={{ opacity: 0, scale: 0.4 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + eliminated.length * 0.12, type: 'spring', stiffness: 300, damping: 12 }}
                      className="grid h-12 w-12 place-items-center rounded-xl font-display text-xl font-black text-white shadow-lg"
                      style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}bb)`, boxShadow: `0 0 28px -4px ${theme.accent}` }}
                    >
                      {letter}
                    </motion.span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {originalOrder.map((l, i) => {
                      const isWinner = l === letter
                      const isOut = eliminated.includes(l)
                      return (
                        <motion.span
                          key={l}
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.06 }}
                          className={`grid h-8 w-8 place-items-center rounded-lg font-grotesk text-sm font-bold ${
                            isWinner ? 'text-white' : isOut ? 'text-slate-500 line-through' : 'text-slate-300'
                          }`}
                          style={isWinner ? { background: theme.accent, boxShadow: `0 0 18px -2px ${theme.accent}` } : undefined}
                        >
                          {l}
                        </motion.span>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Simple-words explanation */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55 }}
              className="mt-8 flex items-start gap-3 rounded-2xl bg-white/5 p-4 text-slate-600 dark:text-slate-300"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: theme.accent }} aria-hidden="true" />
              <Explanation data={data} theme={theme} />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
