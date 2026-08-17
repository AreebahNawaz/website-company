import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { blog } from '../data/content'

function BlogCard({ post, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 55 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: 'easeOut' } }}
      className="group rounded-2xl border p-9 flex flex-col relative overflow-hidden cursor-pointer"
      style={{
        borderColor: 'rgba(255,255,255,0.08)',
        background: 'linear-gradient(145deg, rgba(21,40,66,0.4) 0%, rgba(13,27,42,0.9) 100%)',
        willChange: 'transform',
      }}
    >
      {/* Clean hover overlay - NO GLOW */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          boxShadow: 'inset 0 0 0 1px rgba(200,16,46,0.25)',
          background: 'linear-gradient(135deg, rgba(200,16,46,0.05) 0%, transparent 60%)',
        }}
      />

      {/* Top border accent */}
      <div
        className="absolute top-0 left-0 h-1 w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-t-2xl"
        style={{ background: 'linear-gradient(to right, #C8102E, #1B3A6B)' }}
      />

      <span className="eyebrow text-accent">{post.tag}</span>

      <h3 className="font-display text-xl font-semibold mt-5 leading-snug group-hover:text-white transition-colors duration-400">
        {post.title}
      </h3>

      <p className="text-sm text-paper-dim mt-4 leading-relaxed flex-1">{post.excerpt}</p>

      <div
        className="flex items-center justify-between mt-7 pt-6"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <span className="text-xs text-paper-dim font-mono">{post.date}</span>
        <motion.div
          className="text-paper-dim group-hover:text-accent transition-colors"
          whileHover={{ x: 4, y: -4 }}
          transition={{ type: 'spring', stiffness: 350, damping: 20 }}
        >
          <ArrowUpRight size={18} strokeWidth={2.5} />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Insights() {
  return (
    <section
      id="insights"
      className="border-y"
      style={{
        background: 'linear-gradient(180deg, #080F18 0%, #0D1B2A 50%, #080F18 100%)',
        borderColor: 'rgba(255,255,255,0.05)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-32 lg:py-40">
        <Reveal className="max-w-3xl mb-20" variant="blur" duration={0.9}>
          <p className="eyebrow mb-5 text-accent">Our Blog</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-balance">
            Latest blog &amp; news
          </h2>
          <motion.div
            className="mt-6 w-24 h-1 rounded-full bg-gradient-to-r from-accent to-primary"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-7">
          {blog.map((post, i) => (
            <BlogCard key={post.title} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
