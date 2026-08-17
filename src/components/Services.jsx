import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { useSpotlight, useTilt } from '../hooks/useAnimations'
import { services } from '../data/content'

function ServiceCard({ service, index }) {
  const { ref: spotRef, pos, onMouseMove: onSpotMove, onMouseLeave: onSpotLeave } = useSpotlight()
  const { ref: tiltRef, springRX, springRY, onMouseMove: onTiltMove, onMouseLeave: onTiltLeave } = useTilt(6)

  const handleMouseMove = (e) => { onSpotMove(e); onTiltMove(e) }
  const handleMouseLeave = () => { onSpotLeave(); onTiltLeave() }
  const setRefs = (el) => { spotRef.current = el; tiltRef.current = el }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
      ref={setRefs}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRX,
        rotateY: springRY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
        background: 'linear-gradient(145deg, rgba(21,40,66,0.5) 0%, rgba(13,27,42,0.9) 100%)',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
      className="relative rounded-2xl border p-8 overflow-hidden cursor-default group transition-all duration-500 hover:border-accent/40 hover:shadow-xl"
    >
      {/* Subtle spotlight - NO NEON */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-400"
        style={{
          opacity: pos.opacity * 0.5,
          background: `radial-gradient(300px circle at ${pos.x} ${pos.y}, rgba(200,16,46,0.08), transparent 70%)`,
        }}
      />

      {/* Top border accent */}
      <div
        className="absolute top-0 left-0 h-1 w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-t-2xl"
        style={{ background: 'linear-gradient(to right, #C8102E, #1B3A6B)' }}
      />

      <div className="relative" style={{ transform: 'translateZ(24px)' }}>
        <span
          className="eyebrow mb-4 block text-accent/70"
          style={{ fontSize: '0.65rem', fontWeight: 600 }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <h3 className="font-display text-xl font-semibold mb-4 group-hover:text-white transition-colors duration-400">
          {service.title}
        </h3>

        <p className="text-sm text-paper-dim leading-relaxed">{service.text}</p>

        {/* Bottom corner accent */}
        <motion.div
          className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-accent"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: (index % 3) * 0.12 + 0.5, type: 'spring', stiffness: 400 }}
        />
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section
      id="services"
      className="border-y relative"
      style={{
        background: 'linear-gradient(180deg, #080F18 0%, #0D1B2A 50%, #080F18 100%)',
        borderColor: 'rgba(255,255,255,0.05)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-32 lg:py-40">
        <Reveal className="max-w-3xl mb-20" variant="blur" duration={0.9}>
          <p className="eyebrow mb-5 text-accent">Our Services</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-balance">
            Services we provide
          </h2>
          <motion.div
            className="mt-6 w-24 h-1 rounded-full bg-gradient-to-r from-accent to-primary"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
