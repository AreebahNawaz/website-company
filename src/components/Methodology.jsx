import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Reveal from './Reveal'
import { methodology } from '../data/content'

function ProgressBar() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.25'] })
  const raw = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const width = useSpring(raw, { stiffness: 70, damping: 20 })

  return (
    <div ref={ref} className="relative h-1 mb-16 overflow-hidden rounded-full bg-white/5">
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ width, background: 'linear-gradient(to right, #C8102E 0%, #1B3A6B 100%)' }}
      />
    </div>
  )
}

function StepCard({ step, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 55, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="p-10 group relative overflow-hidden cursor-default bg-surface/40 backdrop-blur-sm hover:bg-surface/60 transition-all duration-500"
      style={{ perspective: 1000 }}
    >
      {/* Corner accent shape */}
      <motion.div
        className="absolute top-0 right-0 w-28 h-28 rounded-bl-full pointer-events-none"
        style={{ background: 'rgba(200,16,46,0.04)' }}
        initial={{ scale: 0, originX: 1, originY: 0 }}
        whileHover={{ scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />

      <motion.span
        className="eyebrow block font-bold text-lg text-accent mb-6"
        initial={{ opacity: 0, x: -15 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.15 + 0.25 }}
      >
        {String(index + 1).padStart(2, '0')}
      </motion.span>

      <h3 className="font-display text-xl font-semibold mb-4 group-hover:text-white transition-colors duration-400">
        {step.title}
      </h3>

      <p className="text-sm text-paper-dim leading-relaxed">{step.text}</p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 h-1 w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-b"
        style={{ background: 'linear-gradient(to right, #C8102E, #1B3A6B)' }}
      />
    </motion.div>
  )
}

export default function Methodology() {
  return (
    <section
      className="border-y relative"
      style={{
        background: 'linear-gradient(180deg, #080F18 0%, #0D1B2A 50%, #080F18 100%)',
        borderColor: 'rgba(255,255,255,0.05)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-32 lg:py-40">
        <Reveal className="max-w-3xl mb-12" variant="blur" duration={0.9}>
          <p className="eyebrow mb-5 text-accent">How We Work</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-balance">
            A process built to ship into production
          </h2>
          <motion.div
            className="mt-6 w-24 h-1 rounded-full bg-gradient-to-r from-accent to-primary"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </Reveal>

        <ProgressBar />

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          {methodology.map((m, i) => (
            <StepCard key={m.title} step={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
