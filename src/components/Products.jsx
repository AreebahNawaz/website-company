import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { useParallax, useTilt } from '../hooks/useAnimations'
import { products } from '../data/content'

function ProductCard({ product, index }) {
  const { ref, springRX, springRY, onMouseMove, onMouseLeave } = useTilt(5)

  return (
    <motion.div
      initial={{ opacity: 0, y: 45, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX: springRX,
        rotateY: springRY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
        borderColor: 'rgba(255,255,255,0.08)',
      }}
      className="rounded-2xl border p-8 group relative overflow-hidden cursor-default bg-surface/30 backdrop-blur-sm hover:border-accent/40 transition-all duration-500"
    >
      {/* Clean hover effect - NO GLOW */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          background: 'linear-gradient(135deg, rgba(200,16,46,0.05) 0%, rgba(27,58,107,0.05) 100%)',
          boxShadow: 'inset 0 0 0 1px rgba(200,16,46,0.2)',
        }}
      />

      <div style={{ transform: 'translateZ(20px)' }}>
        <span className="eyebrow text-accent">{product.tag}</span>
        <h3 className="font-display text-xl font-semibold mt-4 group-hover:text-white transition-colors duration-400">
          {product.name}
        </h3>
        <p className="mt-4 text-sm text-paper-dim leading-relaxed">{product.text}</p>
      </div>
    </motion.div>
  )
}

export default function Products() {
  const [featured, ...rest] = products
  const { ref: parallaxRef, y: parallaxY } = useParallax(25)

  return (
    <section id="products" className="mx-auto max-w-7xl px-6 lg:px-10 py-32 lg:py-40">
      <Reveal className="max-w-3xl mb-20" variant="blur" duration={0.9}>
        <p className="eyebrow mb-5 text-accent">Our Products</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-balance">
          Recently delivered, already in use
        </h2>
        <motion.div
          className="mt-6 w-24 h-1 rounded-full bg-gradient-to-r from-accent to-primary"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </Reveal>

      {/* Featured */}
      <Reveal
        variant="scale"
        duration={0.9}
        className="rounded-3xl p-10 lg:p-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center mb-8 group relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(21,40,66,0.4) 0%, rgba(13,27,42,0.9) 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="relative">
          <span className="eyebrow text-accent">{featured.tag}</span>
          <h3 className="font-display text-4xl font-bold mt-5 group-hover:text-white transition-colors duration-400">
            {featured.name}
          </h3>
          <p className="mt-6 text-paper-dim leading-relaxed text-lg">{featured.text}</p>
        </div>

        <motion.div
          ref={parallaxRef}
          style={{ y: parallaxY }}
          className="rounded-2xl h-60 lg:h-72 grid place-items-center overflow-hidden relative"
          css={{ background: '#080F18', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute rounded-full"
              style={{
                width: ring * 85,
                height: ring * 85,
                border: '1px solid rgba(200,16,46,0.12)',
              }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.08, 0.3],
              }}
              transition={{
                duration: 3.5 + ring * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: ring * 0.5,
              }}
            />
          ))}
          <span className="font-display text-7xl font-bold select-none relative z-10 text-accent/15">
            {featured.name.slice(0, 2).toUpperCase()}
          </span>
        </motion.div>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-7">
        {rest.map((p, i) => (
          <ProductCard key={p.name} product={p} index={i} />
        ))}
      </div>
    </section>
  )
}
