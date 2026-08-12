import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Compass, Waypoints, ArrowRight, Info } from 'lucide-react'
import { RESULT_THEMES, FLAMES_MEANINGS } from '../../data/resultContent.js'
import PopupDecor from '../result/popups/PopupDecor.jsx'

function CountUp({ value }) {
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : 0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (reduce || startedRef.current) return
    startedRef.current = true
    const target = value
    let acc = 0
    const step = () => {
      acc += Math.max(1, Math.ceil(target / 45))
      if (acc >= target) {
        setDisplay(target)
      } else {
        setDisplay(acc)
        requestAnimationFrame(step)
      }
    }
    const raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [reduce, value])

  return <span>{display}</span>
}

function Explanation({ data, theme }) {
  const { total, commonCount, possibilities } = data
  const { ways, counts } = possibilities

  let text
  if (total <= 0) {
    text = `Your names match letter-for-letter, so the wheel never really turns (count = ${total}). There is exactly one way to reach ${theme.label}: the calculation itself.`
  } else if (ways === 1) {
    text = `Your names removed ${commonCount} shared letter${commonCount === 1 ? '' : 's'} and produced a count of ${total} around the wheel. Re-running the same elimination for every possible count from 1 to ${total}, only ${counts.join(', ')} lands on ${theme.label} — and that is your own count.`
  } else {
    text = `Your names removed ${commonCount} shared letter${commonCount === 1 ? '' : 's'} and produced a count of ${total} around the wheel. Re-running the same elimination for every possible count from 1 to ${total}, ${ways} counts land on ${theme.label}: ${counts.join(', ')}. Your own count of ${total} is one of them.`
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

  const matches = possibilities.counts

  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      aria-labelledby="possibility-heading"
      className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-4 pt-8 sm:px-6"
    >
      <motion.div
        style={{ perspective: 1200 }}
        whileHover={reduce ? undefined : { y: -4 }}
        className="relative"
      >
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
                <p className="text-xs text-slate-500 dark:text-slate-400">How many ways the wheel could have landed here</p>
              </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
              {/* Highlighted result */}
              <motion.div
                initial={reduce ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.15 }}
                className="mx-auto flex flex-col items-center"
              >
                <motion.div
                  animate={reduce ? undefined : { scale: [1, 1.07, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  className={`relative grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br text-white ${theme.glow}`}
                  style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}bb)` }}
                >
                  <span className="font-display text-6xl font-black drop-shadow-lg">{letter}</span>
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border-2"
                    style={{ borderColor: theme.accent }}
                    animate={reduce ? undefined : { scale: [1, 1.5], opacity: [0.8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                  />
                </motion.div>
                <p className="mt-3 font-display text-sm font-bold" style={{ color: theme.accent }}>
                  {theme.label}
                </p>
                <p className="font-grotesk text-[10px] uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                  {FLAMES_MEANINGS[letter]}
                </p>
              </motion.div>

              {/* Ways counter */}
              <div className="text-center lg:text-left">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 }}
                  className="font-display text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400"
                >
                  Possible Ways to Get This Result
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, type: 'spring', stiffness: 180, damping: 15 }}
                  className="mt-1 font-display text-6xl font-black sm:text-7xl"
                  style={{ color: theme.accent }}
                >
                  <CountUp value={possibilities.ways} />
                </motion.p>

                {matches.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.45 }}
                    className="mt-3 flex flex-wrap items-center justify-center gap-1.5 lg:justify-start"
                  >
                    <span className="text-xs text-slate-500 dark:text-slate-400">Landing counts:</span>
                    {matches.map((n) => (
                      <motion.span
                        key={n}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + n * 0.02 }}
                        className="rounded-lg px-2 py-0.5 font-grotesk text-xs font-bold"
                        style={{ background: `${theme.accent}1f`, color: theme.accent }}
                      >
                        {n}
                      </motion.span>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Calculation path */}
            <div className="mt-10">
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
                        isWinner
                          ? 'text-white'
                          : isOut
                            ? 'text-slate-500 line-through'
                            : 'text-slate-300'
                      }`}
                      style={isWinner ? { background: theme.accent, boxShadow: `0 0 18px -2px ${theme.accent}` } : undefined}
                    >
                      {l}
                    </motion.span>
                  )
                })}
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
