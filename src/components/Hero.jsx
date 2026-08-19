import { Suspense, lazy } from 'react'
import { ArrowRight } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useMagnet } from '../hooks/useAnimations'

const NetworkCore = lazy(() => import('../three/NetworkCore'))

function SplitHeading({ text }) {
  const words = text.split(' ')
  return (
    <motion.h1
      className="font-display text-balance text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight relative z-20"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05, delayChildren: 0.4 } },
      }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '120%', opacity: 0, rotateX: 90 },
              visible: { y: '0%', opacity: 1, rotateX: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  )
}

function MagneticBtn({ href, children, primary }) {
  const { ref, springX, springY, onMouseMove, onMouseLeave } = useMagnet(0.3)
  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={
        primary
          ? 'inline-flex items-center gap-2.5 rounded-full font-semibold px-8 py-4 relative overflow-hidden group text-white shadow-lg'
          : 'inline-flex items-center gap-2.5 rounded-full border-2 border-white/15 px-8 py-4 text-paper hover:border-accent/50 transition-all relative overflow-hidden group backdrop-blur-sm'
      }
      style={primary ? { background: 'linear-gradient(135deg, #E8503A 0%, #D84632 100%)' } : {}}
    >
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      {primary && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      )}
    </motion.a>
  )
}

export default function Hero() {
  const { scrollYProgress } = useScroll()
  const scale3D = useTransform(scrollYProgress, [0, 0.3], [1, 1.15])
  const opacity3D = useTransform(scrollYProgress, [0, 0.3], [0.8, 0])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Subtle background gradients - NO NEON */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute w-[900px] h-[900px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #1E4364 0%, transparent 65%)',
            top: '-15%',
            left: '-10%',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute w-[700px] h-[700px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, #E8503A 0%, transparent 65%)',
            bottom: '10%',
            right: '-5%',
            filter: 'blur(90px)',
          }}
        />
      </div>

      {/* 3D Model BEHIND text - positioned absolutely, centered */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ scale: scale3D, opacity: opacity3D }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.8, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="w-full h-full max-w-5xl max-h-[700px]">
          <Suspense fallback={null}>
            <NetworkCore className="w-full h-full" />
          </Suspense>
        </div>
      </motion.div>

      {/* Content ON TOP of 3D model */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10 text-center">
        {/* Eyebrow badge */}
        <motion.div
          className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border backdrop-blur-md"
          style={{
            borderColor: 'rgba(232,80,58,0.3)',
            background: 'rgba(27,59,93,0.6)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="eyebrow text-accent text-xs">Innovate — Transform — Inspire</span>
        </motion.div>

        <SplitHeading text="Applied research and AI-driven security for a digital-first Pakistan" />

        <motion.p
          className="mt-8 text-xl text-paper-dim max-w-3xl mx-auto leading-relaxed relative z-20 backdrop-blur-sm"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          IRAB Technologies helps organizations navigate digital change through
          innovative technology solutions, practical training, and
          research-driven strategies — built at Air University, Islamabad.
        </motion.p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-5 relative z-20">
          <MagneticBtn href="#contact" primary>
            Talk to Our Team
            <ArrowRight size={18} strokeWidth={2.5} />
          </MagneticBtn>
          <MagneticBtn href="#about">
            Learn More
          </MagneticBtn>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-1 h-2 rounded-full bg-accent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
