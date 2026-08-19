import { useState } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { contact } from '../data/content'

function AnimatedInput({ as: Tag = 'input', className = '', ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="relative">
      <Tag
        {...props}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full rounded-lg px-5 py-4 text-sm placeholder:text-paper-dim/40 outline-none transition-all duration-400 ${className}`}
        style={{
          background: 'rgba(21,40,66,0.3)',
          border: `2px solid ${focused ? 'rgba(232,80,58,0.5)' : 'rgba(255,255,255,0.08)'}`,
        }}
      />
      {focused && (
        <motion.div
          className="absolute bottom-0 left-0 h-0.5"
          style={{ background: '#E8503A' }}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
    </div>
  )
}

function InfoItem({ icon: Icon, label, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -4 }}
    >
      <Icon className="mb-4 text-accent" size={22} strokeWidth={2} />
      <p className="text-xs eyebrow text-paper-dim mb-2">{label}</p>
      {children}
    </motion.div>
  )
}

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 lg:px-10 py-32 lg:py-40">
      <Reveal className="max-w-3xl mb-20" variant="blur" duration={0.9}>
        <p className="eyebrow mb-5 text-accent">Get In Touch</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-balance">
          Contact for any query
        </h2>
        <motion.div
          className="mt-6 w-24 h-1 rounded-full bg-gradient-to-r from-accent to-primary"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </Reveal>

      <div className="grid lg:grid-cols-2 gap-16">
        <Reveal variant="slide-left" duration={0.8} className="space-y-10">
          <div className="grid gap-8 sm:grid-cols-3">
            <InfoItem icon={MapPin} label="Address">
              <p className="text-sm text-paper-dim leading-relaxed">{contact.address}</p>
            </InfoItem>
            <InfoItem icon={Phone} label="Call Us">
              <a href={`tel:${contact.phone}`} className="text-sm text-paper-dim hover:text-paper transition-colors">
                {contact.phone}
              </a>
            </InfoItem>
            <InfoItem icon={Mail} label="Email Us">
              <a href={`mailto:${contact.email}`} className="text-sm text-paper-dim hover:text-paper transition-colors">
                {contact.email}
              </a>
            </InfoItem>
          </div>

          <motion.div
            className="rounded-2xl overflow-hidden h-72"
            style={{ border: '1px solid rgba(255,255,255,0.08)' }}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ scale: 1.01 }}
          >
            <iframe
              title="IRAB Technologies location"
              src={contact.mapEmbed}
              className="w-full h-full grayscale contrast-125 invert-[0.92]"
              loading="lazy"
            />
          </motion.div>
        </Reveal>

        <Reveal variant="slide-right" delay={0.15} duration={0.8}>
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true) }}
            className="rounded-2xl p-10 space-y-6 relative overflow-hidden"
            style={{
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'linear-gradient(145deg, rgba(21,40,66,0.4) 0%, rgba(13,27,42,0.9) 100%)',
            }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <AnimatedInput required placeholder="Your name" />
              <AnimatedInput required type="email" placeholder="Your email" />
            </div>
            <AnimatedInput placeholder="Subject" />
            <AnimatedInput as="textarea" required rows={5} placeholder="Your message" className="resize-none" />

            <motion.button
              type="submit"
              className="w-full rounded-full font-semibold px-8 py-4 relative overflow-hidden group text-white shadow-lg"
              style={{ background: 'linear-gradient(135deg, #E8503A 0%, #D84632 100%)' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            >
              <span className="relative z-10">{sent ? 'Message Sent ✓' : 'Send Message'}</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              />
            </motion.button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
