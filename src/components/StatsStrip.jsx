import { motion } from 'framer-motion'
import { useCountUp } from '../hooks/useAnimations'
import { stats } from '../data/content'

function StatTile({ stat }) {
  const { ref, display } = useCountUp(stat.value, 2400)

  return (
    <div
      ref={ref}
      className="flex-shrink-0 flex flex-col items-center justify-center px-16 py-10 group"
      style={{ minWidth: '280px' }}
    >
      {/* Clean vertical line */}
      <div
        className="w-0.5 h-10 mb-6 rounded-full"
        style={{ background: 'linear-gradient(to bottom, transparent, #C8102E, transparent)' }}
      />

      <div className="font-display text-6xl sm:text-7xl font-bold tabular-nums text-accent mb-3">
        {display}
      </div>

      <div className="text-center">
        {stat.label.split(' ').map((word, i) => (
          <div key={i} className="text-sm font-medium text-paper-dim uppercase tracking-wider">
            {word}
          </div>
        ))}
      </div>

      {/* Bottom accent mark */}
      <div className="mt-5 w-12 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent opacity-40" />
    </div>
  )
}

function Divider() {
  return (
    <div
      className="flex-shrink-0 self-center h-20 w-px"
      style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.1), transparent)' }}
    />
  )
}

export default function StatsStrip() {
  const doubled = [...stats, ...stats, ...stats, ...stats]

  return (
    <motion.section
      className="relative overflow-hidden border-y"
      style={{
        borderColor: 'rgba(255,255,255,0.06)',
        background: 'linear-gradient(to right, #080F18 0%, #0D1B2A 50%, #080F18 100%)',
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
    >
      {/* Fade masks */}
      <div
        className="absolute left-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #080F18, transparent)' }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #080F18, transparent)' }}
      />

      {/* Section label */}
      <motion.div
        className="relative z-20 text-center pt-12 pb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <span className="eyebrow text-accent">Our Impact in Numbers</span>
      </motion.div>

      {/* Infinite ticker */}
      <div className="relative overflow-hidden py-6">
        <div className="ticker-track flex items-stretch" style={{ width: 'max-content' }}>
          {doubled.map((s, i) => (
            <div key={i} className="flex items-stretch">
              <StatTile stat={s} />
              <Divider />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom decorative line */}
      <motion.div
        className="h-0.5 mx-auto mb-10 rounded-full"
        style={{
          background: 'linear-gradient(to right, transparent, #C8102E, #1B3A6B, transparent)',
          maxWidth: '500px',
        }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.section>
  )
}
