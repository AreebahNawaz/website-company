import { useEffect, useRef, useState, useCallback } from 'react'
import { useScroll, useTransform, useSpring, useMotionValue, useInView } from 'framer-motion'

/* ─────────────────────────────────────────────
   useParallax
   Returns a springy motionValue that moves
   `distance` px as the ref element scrolls
   through the viewport.
───────────────────────────────────────────── */
export function useParallax(distance = 60) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const raw = useTransform(scrollYProgress, [0, 1], [-distance, distance])
  const y = useSpring(raw, { stiffness: 80, damping: 20 })
  return { ref, y }
}

/* ─────────────────────────────────────────────
   useMagnet
   Moves an element toward the cursor when
   hovered, snaps back on leave.
───────────────────────────────────────────── */
export function useMagnet(strength = 0.35) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 18 })
  const springY = useSpring(y, { stiffness: 200, damping: 18 })

  const onMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * strength)
    y.set((e.clientY - cy) * strength)
  }, [x, y, strength])

  const onMouseLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return { ref, springX, springY, onMouseMove, onMouseLeave }
}

/* ─────────────────────────────────────────────
   useTilt
   3-D card tilt following the cursor.
   Returns ref + inline style object.
───────────────────────────────────────────── */
export function useTilt(maxAngle = 12) {
  const ref = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springRX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const springRY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  const onMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width   // 0 → 1
    const py = (e.clientY - rect.top) / rect.height   // 0 → 1
    rotateY.set((px - 0.5) * maxAngle * 2)
    rotateX.set((0.5 - py) * maxAngle * 2)
  }, [rotateX, rotateY, maxAngle])

  const onMouseLeave = useCallback(() => {
    rotateX.set(0)
    rotateY.set(0)
  }, [rotateX, rotateY])

  return { ref, springRX, springRY, onMouseMove, onMouseLeave }
}

/* ─────────────────────────────────────────────
   useCountUp
   Counts from 0 to `end` when the ref enters
   the viewport. Supports suffix like "+" or "%".
───────────────────────────────────────────── */
export function useCountUp(end, duration = 2000) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState('0')
  const hasRun = useRef(false)

  // Parse numeric part and suffix (e.g. "200+" → 200, "+")
  const numeric = parseFloat(String(end).replace(/[^0-9.]/g, ''))
  const suffix = String(end).replace(/[0-9.]/g, '')

  useEffect(() => {
    if (!inView || hasRun.current) return
    hasRun.current = true
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // ease-out-expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      const current = Math.round(eased * numeric)
      setDisplay(current + suffix)
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [inView, numeric, suffix, duration])

  return { ref, display }
}

/* ─────────────────────────────────────────────
   useTextSplit
   Splits a string into word/char spans for
   staggered reveal animations.
   Returns array of { char, wordIndex, charIndex }
───────────────────────────────────────────── */
export function useTextSplit(text, mode = 'words') {
  if (mode === 'chars') {
    return text.split('').map((char, i) => ({ char, index: i }))
  }
  // words
  return text.split(' ').map((word, i) => ({ word, index: i }))
}

/* ─────────────────────────────────────────────
   useScrollProgress
   Returns a 0→1 spring for an element
   scrolling through the viewport.
───────────────────────────────────────────── */
export function useScrollProgress() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 18 })
  return { ref, progress }
}

/* ─────────────────────────────────────────────
   useSpotlight
   Tracks mouse position for CSS spotlight on
   a card. Returns ref + onMouseMove handler
   + CSS custom props to apply.
───────────────────────────────────────────── */
export function useSpotlight() {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: '50%', y: '50%', opacity: 0 })

  const onMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPos({
      x: `${e.clientX - rect.left}px`,
      y: `${e.clientY - rect.top}px`,
      opacity: 1,
    })
  }, [])

  const onMouseLeave = useCallback(() => {
    setPos((p) => ({ ...p, opacity: 0 }))
  }, [])

  return { ref, pos, onMouseMove, onMouseLeave }
}
