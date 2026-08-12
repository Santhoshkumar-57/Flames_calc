import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { SkipForward } from 'lucide-react'
import { FLAMES_LETTERS, letterMeaning } from '../../lib/flames.js'
import { WHEEL_COLORS } from '../../data/resultContent.js'
import FlamesWheel from './FlamesWheel.jsx'

function LetterChip({ char, common, index, animateCross }) {
  return (
    <motion.span
      key={`${char}-${index}`}
      initial={{ opacity: 0, scale: 0.4, y: 18 }}
      animate={{
        opacity: animateCross && common ? 0.3 : 1,
        scale: animateCross && common ? 0.85 : 1,
        y: 0,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className={`grid h-10 w-10 place-items-center rounded-xl font-display text-lg font-bold shadow-md sm:h-12 sm:w-12 sm:text-xl ${
        animateCross && common
          ? 'bg-slate-400/20 text-slate-400 line-through'
          : 'bg-white/10 text-white'
      }`}
    >
      {char}
    </motion.span>
  )
}

function CountUp({ value, label }) {
  const [display, setDisplay] = useState(0)
  const doneRef = useRef(false)

  useEffect(() => {
    if (doneRef.current) return
    doneRef.current = true
    const step = () => {
      setDisplay((d) => {
        const next = d + Math.max(1, Math.ceil(value / 40))
        return next >= value ? value : next
      })
    }
    const id = setInterval(step, 45)
    const stop = setTimeout(() => clearInterval(id), 45 * 40 + 100)
    return () => {
      clearInterval(id)
      clearTimeout(stop)
    }
  }, [value])

  return (
    <div className="text-center">
      <div className="font-display text-6xl font-black text-gradient sm:text-7xl">{display}</div>
      <div className="mt-2 text-sm font-medium tracking-wide text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  )
}

/**
 * Cinematic calculation sequence: letters → count → wheel elimination → reveal.
 */
export default function CalculationAnimation({ data, name1, name2, onComplete }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState('letters')
  const [crossed, setCrossed] = useState(false)
  const [roundIndex, setRoundIndex] = useState(0)
  const timerRef = useRef([])

  useEffect(() => {
    const timers = timerRef.current
    if (reduce) {
      onComplete(data.resultKey, data)
      return () => timers.forEach(clearTimeout)
    }
    const pushTimer = (fn, ms) => {
      timers.push(window.setTimeout(fn, ms))
    }

    const WHEEL_START = 4600
    pushTimer(() => setCrossed(true), 900)
    pushTimer(() => setPhase('total'), 2600)
    pushTimer(() => setPhase('wheel'), WHEEL_START)

    const roundDelays = [0, 1300, 2700, 4100, 5500]
    roundDelays.forEach((d, i) => {
      if (i < 4) pushTimer(() => setRoundIndex(i + 1), WHEEL_START + d)
    })
    pushTimer(() => setPhase('reveal'), WHEEL_START + roundDelays[4] + 400)
    pushTimer(() => onComplete(data.resultKey, data), WHEEL_START + roundDelays[4] + 1400)

    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const eliminated = data.rounds.slice(0, Math.min(roundIndex, 5)).map((r) => r.eliminated)

  return (
    <section
      aria-live="polite"
      className="relative z-10 mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col items-center justify-center gap-10 px-4 py-24 sm:px-6"
    >
      <button
        type="button"
        onClick={() => onComplete(data.resultKey, data)}
        className="absolute right-4 top-4 flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:text-orange-500 dark:text-slate-500"
      >
        <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
        Skip animation
      </button>

      <AnimatePresence mode="wait">
        {phase === 'letters' && (
          <motion.div
            key="letters"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4 }}
            className="w-full text-center"
          >
            <h2 className="mb-8 font-display text-2xl font-bold text-slate-800 sm:text-3xl dark:text-white">
              Comparing the letters of
            </h2>
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-12">
              <div className="flex flex-col items-center gap-3">
                <p className="font-display text-sm font-semibold uppercase tracking-widest text-orange-500">{name1}</p>
                <div className="flex max-w-full flex-wrap justify-center gap-1.5">
                  {data.sharedA.map((l, i) => (
                    <LetterChip key={i} char={l.char} common={l.common} index={i} animateCross={crossed} />
                  ))}
                </div>
              </div>
              <span aria-hidden="true" className="font-display text-3xl font-black text-slate-500">+</span>
              <div className="flex flex-col items-center gap-3">
                <p className="font-display text-sm font-semibold uppercase tracking-widest text-violet-400">{name2}</p>
                <div className="flex max-w-full flex-wrap justify-center gap-1.5">
                  {data.sharedB.map((l, i) => (
                    <LetterChip key={i} char={l.char} common={l.common} index={i} animateCross={crossed} />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-6 h-6 text-sm text-slate-500 dark:text-slate-400">
              {crossed ? `${data.commonCount} shared letter${data.commonCount === 1 ? '' : 's'} crossed out…` : 'Scanning for shared letters…'}
            </p>
          </motion.div>
        )}

        {phase === 'total' && (
          <motion.div
            key="total"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.45, type: 'spring' }}
            className="w-full text-center"
          >
            <h2 className="mb-10 font-display text-2xl font-bold text-slate-800 sm:text-3xl dark:text-white">
              The cosmic count
            </h2>
            <div className="flex items-end justify-center gap-10 sm:gap-16">
              <CountUp value={data.commonCount} label={`shared letters removed`} />
              <span aria-hidden="true" className="font-display text-4xl font-black text-slate-600 dark:text-slate-300">−</span>
              <CountUp value={data.total} label="steps around the wheel" />
            </div>
            <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
              ({data.lengthA} + {data.lengthB} − 2 × {data.commonCount} = {data.total})
            </p>
          </motion.div>
        )}

        {phase === 'wheel' && (
          <motion.div
            key="wheel"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="flex w-full flex-col items-center gap-8"
          >
            <h2 className="font-display text-2xl font-bold text-slate-800 sm:text-3xl dark:text-white">
              Spinning the wheel of fate
            </h2>
            <FlamesWheel eliminated={eliminated} result="" colors={Object.values(WHEEL_COLORS)} />
            <div className="flex items-center gap-2 font-grotesk text-xs tracking-widest text-slate-500 dark:text-slate-400">
              {FLAMES_LETTERS.map((l) => (
                <span key={l} className={eliminated.includes(l) ? 'text-slate-600 line-through' : 'font-bold text-orange-500'}>
                  {l}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {phase === 'reveal' && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 200, damping: 14 }}
            className="w-full text-center"
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
              The wheel has spoken
            </p>
            <motion.div
              animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
              transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 1 }}
              className="relative mx-auto grid h-36 w-36 place-items-center rounded-full bg-gradient-to-br from-orange-500 via-rose-500 to-pink-500 shadow-2xl shadow-rose-500/50 sm:h-44 sm:w-44"
            >
              <span className="font-display text-7xl font-black text-white drop-shadow-lg sm:text-8xl">{data.result}</span>
            </motion.div>
            <h2 className="mt-8 font-display text-2xl font-bold text-slate-800 sm:text-3xl dark:text-white">
              {letterMeaning(data.result)}
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Unveiling your destiny…</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
