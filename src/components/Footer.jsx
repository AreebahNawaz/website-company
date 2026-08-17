import { motion } from 'framer-motion'
import { nav, contact } from '../data/content'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}
const colVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

function FooterLink({ href, children }) {
  return (
    <a href={href} className="relative text-sm text-paper-dim hover:text-paper transition-colors group inline-block">
      {children}
      <span
        className="absolute bottom-0 left-0 h-px w-full scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ background: '#C8102E' }}
      />
    </a>
  )
}

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.07)', background: 'linear-gradient(180deg, #0D1B2A 0%, #080F18 100%)' }}>
      {/* Top accent line */}
      <div className="h-0.5" style={{ background: 'linear-gradient(to right, transparent, #C8102E, #1B3A6B, transparent)' }} />

      <motion.div
        className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid sm:grid-cols-[1.2fr_0.8fr_0.8fr] gap-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={containerVariants}
      >
        {/* Brand */}
        <motion.div variants={colVariants}>
          <img src="/logo.svg" alt="IRAB Technologies" className="h-16 w-auto mb-4" />
          <p className="text-sm text-paper-dim max-w-sm leading-relaxed">
            We specialize in technology innovation, advanced trainings, and applied
            research to address modern digital challenges — connecting technology,
            education, and innovation for long-term impact.
          </p>
        </motion.div>

        {/* Nav */}
        <motion.div variants={colVariants}>
          <p className="eyebrow text-paper-dim mb-4">Navigate</p>
          <ul className="space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <FooterLink href={item.href}>{item.label}</FooterLink>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div variants={colVariants}>
          <p className="eyebrow text-paper-dim mb-4">Contact</p>
          <ul className="space-y-2.5 text-sm text-paper-dim">
            {[contact.address, contact.phone, contact.email].map((item, i) => (
              <motion.li
                key={i}
                whileHover={{ x: 4, color: '#F0F4FF' }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <motion.div
          className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col sm:flex-row gap-3 justify-between text-xs text-paper-dim"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span>© {new Date().getFullYear()} IRAB Technologies. All rights reserved.</span>
          <span>Air University Technology Park, Islamabad</span>
        </motion.div>
      </div>
    </footer>
  )
}
