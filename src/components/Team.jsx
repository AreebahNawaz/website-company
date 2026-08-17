import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { useTilt, useMagnet } from '../hooks/useAnimations'
import { team } from '../data/content'

function LinkedinGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" {...props}>
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.65 1.8-2.65 3.65V23h-4V8z" />
    </svg>
  )
}

function initials(name) {
  return name.replace('Dr.', '').trim().split(' ').map((w) => w[0]).join('').slice(0, 2)
}

function MagneticSocial({ href, label }) {
  const { ref, springX, springY, onMouseMove, onMouseLeave } = useMagnet(0.4)
  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY, borderColor: 'rgba(255,255,255,0.12)' }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="inline-grid place-items-center w-9 h-9 rounded-full border mt-5 text-paper-dim"
      aria-label={label}
      whileHover={{ scale: 1.2, color: '#C8102E', borderColor: 'rgba(200,16,46,0.5)' }}
      whileTap={{ scale: 0.95 }}
    >
      <LinkedinGlyph />
    </motion.a>
  )
}

function TeamCard({ member, index }) {
  const { ref, springRX, springRY, onMouseMove, onMouseLeave } = useTilt(8)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.13, ease: [0.16, 1, 0.3, 1] }}
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX: springRX,
        rotateY: springRY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
        borderColor: 'rgba(255,255,255,0.08)',
        background: 'linear-gradient(145deg, rgba(21,40,66,0.4) 0%, rgba(13,27,42,0.9) 100%)',
      }}
      className="rounded-2xl border p-9 text-center group relative overflow-hidden cursor-default hover:border-accent/40 transition-all duration-500"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(200,16,46,0.04), transparent)' }}
      />

      <div style={{ transform: 'translateZ(28px)' }}>
        {/* Avatar with clean pulse - NO GLOW */}
        <div className="relative mx-auto w-24 h-24 mb-6">
          <motion.div
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: 'rgba(200,16,46,0.2)' }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.4, 0, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.6,
            }}
          />
          <div
            className="w-full h-full rounded-full grid place-items-center font-display text-2xl font-bold text-white group-hover:scale-105 transition-transform duration-400"
            style={{
              background: 'linear-gradient(135deg, #1B3A6B 0%, #C8102E 100%)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
            }}
          >
            {initials(member.name)}
          </div>
        </div>

        <h3 className="font-display text-xl font-semibold mt-2 group-hover:text-white transition-colors duration-400">
          {member.name}
        </h3>
        <p className="text-sm text-paper-dim mt-2">{member.role}</p>
        <MagneticSocial href="#" label={`${member.name} on LinkedIn`} />
      </div>
    </motion.div>
  )
}

export default function Team() {
  return (
    <section id="team" className="mx-auto max-w-7xl px-6 lg:px-10 py-32 lg:py-40">
      <Reveal className="max-w-3xl mb-20" variant="blur" duration={0.9}>
        <p className="eyebrow mb-5 text-accent">Our Team</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-balance">
          Meet the people behind the work
        </h2>
        <motion.div
          className="mt-6 w-24 h-1 rounded-full bg-gradient-to-r from-accent to-primary"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </Reveal>

      <div className="grid sm:grid-cols-3 gap-7">
        {team.map((member, i) => (
          <TeamCard key={member.name} member={member} index={i} />
        ))}
      </div>
    </section>
  )
}
