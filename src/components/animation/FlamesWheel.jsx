import { useMemo, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { FLAMES_MEANINGS } from '../../data/resultContent.js'

const SIZE = 320
const C = SIZE / 2
const R = 132
const TAU = Math.PI * 2

function piePath(i) {
  const a0 = -Math.PI / 2 + (i * TAU) / 6
  const a1 = a0 + TAU / 6
  const x1 = C + R * Math.cos(a0)
  const y1 = C + R * Math.sin(a0)
  const x2 = C + R * Math.cos(a1)
  const y2 = C + R * Math.sin(a1)
  return `M ${C} ${C} L ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2} Z`
}

function letterPosition(i) {
  const mid = -Math.PI / 2 + ((i + 0.5) * TAU) / 6
  return { x: C + R * 0.68 * Math.cos(mid), y: C + R * 0.68 * Math.sin(mid) + 4 }
}

/**
 * Animated FLAMES wheel of fortune.
 * @param {Object} props
 * @param {string[]} props.eliminated - letters eliminated so far (in order)
 * @param {string} props.result - the surviving letter
 * @param {string[]} props.colors - 6 colors indexed by FLAMES position
 */
export default function FlamesWheel({ eliminated = [], result = '', colors }) {
  const reduce = useReducedMotion()
  const [picked, setPicked] = useState(null)

  const rotations = useMemo(() => {
    const arr = []
    eliminated.forEach((letter, r) => {
      const p = 'FLAMES'.indexOf(letter)
      arr.push(720 * (r + 1) - 60 * p)
    })
    return arr
  }, [eliminated])

  const rotate = rotations.length ? rotations[rotations.length - 1] : 0
  const activeCount = eliminated.length

  return (
    <div className="relative flex flex-col items-center gap-4" role="img" aria-label="FLAMES wheel showing the elimination process">
      <div className="relative">
        {/* outer glow ring */}
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full opacity-60 blur-xl"
          style={{ background: 'linear-gradient(120deg, rgba(251,146,60,.5), rgba(244,63,94,.5), rgba(139,92,246,.5))' }}
        />

        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="relative drop-shadow-2xl">
          {/* spin group */}
          <motion.g
            animate={{ rotate: reduce ? 0 : rotate }}
            transition={reduce ? undefined : { duration: 1.15, ease: [0.16, 0.84, 0.24, 1] }}
            style={{ transformOrigin: '160px 160px' }}
          >
            {FLAMES_MEANINGS &&
              Object.keys(FLAMES_MEANINGS).map((letter, i) => {
                const eliminatedHere = eliminated.includes(letter)
                const isWinner = letter === result && activeCount >= 5
                const color = colors[i]
                return (
                  <motion.g
                    key={letter}
                    role="button"
                    tabIndex={isWinner || eliminatedHere ? -1 : 0}
                    aria-label={`${FLAMES_MEANINGS[letter]} — click to learn more`}
                    onClick={() => !eliminatedHere && setPicked(letter)}
                    onKeyDown={(e) => e.key === 'Enter' && !eliminatedHere && setPicked(letter)}
                    className={eliminatedHere || isWinner ? '' : 'cursor-pointer outline-none'}
                    animate={{
                      opacity: eliminatedHere ? 0.18 : 1,
                      scale: isWinner ? [1, 1.05, 1] : 1,
                    }}
                    transition={{ duration: 0.5 }}
                    whileHover={!eliminatedHere && !reduce ? { scale: 1.03, filter: 'brightness(1.25)' } : undefined}
                    whileTap={!eliminatedHere && !reduce ? { scale: 0.96 } : undefined}
                  >
                    <path d={piePath(i)} fill={color} opacity={eliminatedHere ? 0.25 : 0.42} stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
                    {eliminatedHere && (
                      <motion.line
                        x1={C}
                        y1={C}
                        x2={letterPosition(i).x}
                        y2={letterPosition(i).y}
                        stroke="rgba(255,255,255,0.7)"
                        strokeWidth="3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    <text
                      x={letterPosition(i).x}
                      y={letterPosition(i).y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-grotesk"
                      fill={eliminatedHere ? 'rgba(148,163,184,.6)' : '#fff'}
                      fontSize="30"
                      fontWeight="700"
                      style={{ opacity: eliminatedHere ? 0.6 : 1 }}
                    >
                      {letter}
                    </text>
                  </motion.g>
                )
              })}
          </motion.g>

          {/* center hub */}
          <circle cx={C} cy={C} r="42" fill="rgba(11,10,22,0.85)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
          <text x={C} y={C - 2} textAnchor="middle" className="font-display" fontSize="15" fontWeight="800" letterSpacing="2" fill="#fb923c">
            FLAMES
          </text>
          <text x={C} y={C + 16} textAnchor="middle" className="font-grotesk" fontSize="9" letterSpacing="1.5" fill="rgba(255,255,255,0.55)">
            {activeCount >= 5 ? `WINNER: ${result}` : `${activeCount}/5 ELIMINATED`}
          </text>

          {/* pointer */}
          <motion.path
            d="M 160 6 L 168 26 L 152 26 Z"
            fill="#fb923c"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="1"
            animate={reduce ? undefined : { scaleY: [1, 1.12, 1] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>

      <AnimatePresence mode="wait">
        {picked ? (
          <motion.p
            key="picked"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center text-sm font-medium text-slate-500 dark:text-slate-400"
          >
            <span className="font-display font-bold text-slate-800 dark:text-white">{picked}</span> = {FLAMES_MEANINGS[picked]} —
            tap another letter to explore
          </motion.p>
        ) : (
          <motion.p
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center text-sm text-slate-500 dark:text-slate-400"
          >
            Tap a letter on the wheel to learn what it means
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
