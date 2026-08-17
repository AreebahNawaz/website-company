import { motion } from 'framer-motion'

const variants = {
  'fade-up': {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  'fade-down': {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0 },
  },
  'slide-left': {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  'slide-right': {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.82 },
    visible: { opacity: 1, scale: 1 },
  },
  'scale-up': {
    hidden: { opacity: 0, scale: 0.6 },
    visible: { opacity: 1, scale: 1 },
  },
  blur: {
    hidden: { opacity: 0, filter: 'blur(18px)', y: 20 },
    visible: { opacity: 1, filter: 'blur(0px)', y: 0 },
  },
  rotate: {
    hidden: { opacity: 0, rotate: -8, y: 30 },
    visible: { opacity: 1, rotate: 0, y: 0 },
  },
  'flip-x': {
    hidden: { opacity: 0, rotateX: 60, y: 40 },
    visible: { opacity: 1, rotateX: 0, y: 0 },
  },
  clip: {
    hidden: { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
    visible: { clipPath: 'inset(0 0% 0 0)', opacity: 1 },
  },
}

export default function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
  variant = 'fade-up',
  duration = 0.7,
  once = true,
}) {
  const Component = motion[as] ?? motion.div
  const chosen = variants[variant] ?? variants['fade-up']

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-72px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      variants={chosen}
      className={className}
      style={variant === 'flip-x' ? { perspective: 1000 } : undefined}
    >
      {children}
    </Component>
  )
}
