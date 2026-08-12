import { motion } from 'framer-motion'
import { FLAMES_MEANINGS, WHEEL_COLORS } from '../../data/resultContent.js'

export default function FlamesLegend() {
  return (
    <section aria-label="What the FLAMES letters mean" className="relative z-10 mx-auto max-w-4xl px-4 pb-6 sm:px-6">
      <div className="glass gradient-border rounded-[2rem] p-6 sm:p-8">
        <h2 className="mb-6 text-center font-display text-xl font-bold text-slate-800 sm:text-2xl dark:text-white">
          What does <span className="text-gradient">FLAMES</span> stand for?
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Object.entries(FLAMES_MEANINGS).map(([letter, meaning], i) => (
            <motion.div
              key={letter}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10"
            >
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl font-display text-lg font-black text-white"
                style={{ background: `linear-gradient(135deg, ${WHEEL_COLORS[letter]}, ${WHEEL_COLORS[letter]}aa)` }}
              >
                {letter}
              </span>
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">{meaning}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
