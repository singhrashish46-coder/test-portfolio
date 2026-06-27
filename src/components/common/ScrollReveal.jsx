/**
 * ScrollReveal — Wraps children in a Framer Motion fade-up reveal
 * triggered when the element enters the viewport.
 */

import { motion } from 'framer-motion'
import useScrollReveal from '@hooks/useScrollReveal'

const ScrollReveal = ({ children, className = '', delay = 0, y = 22 }) => {
  const { ref, isInView } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default ScrollReveal
