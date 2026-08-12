import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const HEARTS = ['❤️', '💛', '💜', '💙', '🤍', '🩷']

export default function FloatingHearts({ count = 10 }) {
  const reduce = useReducedMotion()
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 14 + Math.random() * 22,
        duration: 9 + Math.random() * 12,
        delay: Math.random() * 8,
        char: HEARTS[(Math.random() * HEARTS.length) | 0],
        opacity: 0.12 + Math.random() * 0.35,
        sway: 18 + Math.random() * 30,
      })),
    [count],
  )

  if (reduce) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="absolute top-0"
            style={{ left: `${h.left}%`, fontSize: h.size, opacity: h.opacity * 0.5 }}
          >
            {h.char}
          </span>
        ))}
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          className="absolute top-0"
          style={{ left: `${h.left}%`, fontSize: h.size }}
          initial={{ y: '-10%', opacity: 0 }}
          animate={{
            y: ['-10vh', '110vh'],
            x: [0, h.sway, -h.sway, h.sway / 2, 0],
            opacity: [0, h.opacity, h.opacity, 0],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 3,
            ease: 'easeInOut',
          }}
        >
          {h.char}
        </motion.span>
      ))}
    </div>
  )
}
