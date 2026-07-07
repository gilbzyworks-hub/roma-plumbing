import type { Variants } from 'motion/react'

// Shared signature easing for all entrance animations.
const EASE = [0.25, 0.46, 0.45, 0.94] as const

/** Fade + rise. The default entrance for most elements. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

/** Fade in from the left (slides right). */
export const fadeRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
}

/** Stagger container — reveals children in sequence. */
export const staggerChildren = (stagger = 0.1, delay = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
})

/** Default scroll-reveal viewport config: animate once, slightly before fully in view. */
export const defaultViewport = { once: true, margin: '-80px' }
