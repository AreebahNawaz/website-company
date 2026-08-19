import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { nav } from '../data/content'
import { useMagnet } from '../hooks/useAnimations'

function NavLink({ href, label, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="relative text-sm text-paper-dim hover:text-paper transition-colors group py-0.5"
    >
      {label}
      <span className="absolute bottom-0 left-0 h-px w-full bg-accent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
    </a>
  )
}

function Logo() {
  const { ref, springX, springY, onMouseMove, onMouseLeave } = useMagnet(0.2)
  return (
    <motion.a
      ref={ref}
      href="#home"
      style={{ x: springX, y: springY }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="flex items-center gap-3"
    >
      <motion.img
        src="/logo.svg"
        alt="IRAB Technologies"
        className="h-12 w-auto"
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      />
    </motion.a>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-deep/95 backdrop-blur-md border-b border-line shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">
        <Logo />

        <nav className="hidden md:flex items-center gap-9">
          {nav.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        <motion.a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full text-sm font-semibold px-5 py-2.5 relative overflow-hidden group text-white"
          style={{ background: 'linear-gradient(135deg, #E8503A 0%, #D84632 100%)' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <span className="relative z-10">Get In Touch</span>
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-600 ease-in-out pointer-events-none" />
        </motion.a>

        <motion.button
          className="md:hidden text-paper"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <X size={24} />
              </motion.span>
            ) : (
              <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Menu size={24} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-bg-deep border-t border-line overflow-hidden"
          >
            <motion.div
              className="px-6 pb-6 pt-2 flex flex-col gap-4"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
            >
              {nav.map((item) => (
                <motion.div key={item.href} variants={{ hidden: { x: -20, opacity: 0 }, visible: { x: 0, opacity: 1 } }}>
                  <NavLink href={item.href} label={item.label} onClick={() => setOpen(false)} />
                </motion.div>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex justify-center rounded-full text-white text-sm font-semibold px-5 py-2.5"
                style={{ background: 'linear-gradient(135deg, #E8503A 0%, #D84632 100%)' }}
                variants={{ hidden: { x: -20, opacity: 0 }, visible: { x: 0, opacity: 1 } }}
              >
                Get In Touch
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
