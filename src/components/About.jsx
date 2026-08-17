import { motion } from 'framer-motion'
import Reveal from './Reveal'

function DrawLine({ delay = 0 }) {
  return (
    <motion.div
      className="h-0.5 mb-10 rounded-full"
      style={{ background: 'linear-gradient(to right, #C8102E 0%, #1B3A6B 60%, transparent 100%)' }}
      initial={{ scaleX: 0, originX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
    />
  )
}

function StaggerParagraph({ text, delay = 0 }) {
  const words = text.split(' ')
  return (
    <motion.p
      className="text-lg text-paper-dim leading-relaxed"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.015, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.26em]"
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.p>
  )
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 lg:px-10 py-32 lg:py-40 relative">
      {/* Background shape */}
      <motion.div
        className="absolute top-1/4 right-0 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #1B3A6B, transparent)' }}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 0.05 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />

      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16 items-start relative">
        <Reveal variant="slide-left" duration={0.9}>
          <DrawLine />
          <p className="eyebrow mb-5 text-accent">About Us</p>
          <motion.h2
            className="font-display text-4xl sm:text-5xl font-bold leading-tight text-balance"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Technology innovation, advanced training, and applied research
          </motion.h2>

          <motion.div
            className="mt-8 pl-5 border-l-4 border-accent py-2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <span className="text-sm text-paper-dim font-medium">Built at Air University, Islamabad</span>
          </motion.div>
        </Reveal>

        <Reveal variant="slide-right" delay={0.15} duration={0.9} className="space-y-7">
          <StaggerParagraph
            text="We specialize in technology innovation, advanced trainings, and applied research to address modern digital challenges. By combining expertise with practical insight, we help organizations grow securely and sustainably."
            delay={0.25}
          />
          <StaggerParagraph
            text="We provide cutting-edge IT solutions, cybersecurity trainings, and research-based services designed to strengthen digital resilience. Our work connects technology, education, and innovation to create long-term impact."
            delay={0.45}
          />
        </Reveal>
      </div>
    </section>
  )
}
