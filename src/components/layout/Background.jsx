import { motion, useReducedMotion } from 'framer-motion'
import ParticleField from '../animation/ParticleField.jsx'
import FloatingHearts from '../animation/FloatingHearts.jsx'

export default function Background() {
  const reduce = useReducedMotion()

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(244,63,94,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(251,146,60,0.1),transparent_55%)]" />

      <motion.div
        className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: 'rgba(139,92,246,0.22)' }}
        animate={reduce ? undefined : { x: ['-55%', '-45%', '-55%'], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-48 -left-32 h-[30rem] w-[30rem] rounded-full blur-[130px]"
        style={{ background: 'rgba(244,63,94,0.16)' }}
        animate={reduce ? undefined : { x: [0, 60, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full blur-[130px]"
        style={{ background: 'rgba(251,146,60,0.14)' }}
        animate={reduce ? undefined : { x: [0, -50, 0], y: [20, -40, 20] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="perspective-1200 absolute -top-24 left-[8%] hidden lg:block" style={{ transform: 'rotateX(62deg)' }}>
        <div className="ring-3d h-80 w-80 animate-spin-slow" style={{ borderColor: 'rgba(251,146,60,0.3)' }} />
      </div>
      <div
        className="perspective-1200 absolute -bottom-40 right-[6%] hidden lg:block"
        style={{ transform: 'rotateX(58deg) rotateZ(20deg)' }}
      >
        <div className="ring-3d h-96 w-96 animate-spin-slow" style={{ borderColor: 'rgba(244,63,94,0.28)', animationDirection: 'reverse' }} />
      </div>

      <ParticleField />
      <FloatingHearts count={9} />
    </div>
  )
}
