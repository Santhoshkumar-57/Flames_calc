import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const DECOR = {
  friends: { emoji: ['⭐', '✨', '🎈', '🎉', '🤝'], count: 12, color: '#f59e0b' },
  love: { emoji: ['❤️', '💘', '🌹', '💖', '💕'], count: 14, color: '#f43f5e' },
  affection: { emoji: ['✨', '💛', '🧸', '🌟', '🍯'], count: 12, color: '#fbbf24' },
  marriage: { emoji: ['💍', '🎊', '✨', '💒', '🥂'], count: 14, color: '#a855f7' },
  enemies: { emoji: ['⚡', '💥', '🔥', '😼', '💢'], count: 10, color: '#dc2626' },
  siblings: { emoji: ['🎈', '🧃', '🍿', '🫂', '🎮'], count: 12, color: '#14b8a6' },
}

/**
 * Theme-aware floating decorations that rain/flicker inside a popup.
 */
export default function PopupDecor({ themeKey, intensity = 1 }) {
  const reduce = useReducedMotion()
  const items = useMemo(() => {
    const spec = DECOR[themeKey] ?? DECOR.friends
    return Array.from({ length: Math.round(spec.count * intensity) }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 14 + Math.random() * 20,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 2,
      char: spec.emoji[(Math.random() * spec.emoji.length) | 0],
      sway: 14 + Math.random() * 26,
    }))
  }, [themeKey, intensity])

  if (reduce) {
    return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">{null}</div>
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      {items.map((it) => (
        <motion.span
          key={it.id}
          className="absolute top-0"
          style={{ left: `${it.left}%`, fontSize: it.size }}
          initial={{ y: -40, opacity: 0 }}
          animate={{
            y: ['0%', '560%'],
            x: [0, it.sway, -it.sway, 0],
            rotate: [0, 30, -20, 0],
            opacity: [0, 1, 1, 0],
          }}
          transition={{ duration: it.duration, delay: it.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          {it.char}
        </motion.span>
      ))}
    </div>
  )
}
