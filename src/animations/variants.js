export const heroText = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

export const heroVisual = {
  hidden:  { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut', delay: 0.2 } },
}

export const drawerVariants = {
  hidden:  { x: '100%' },
  visible: { x: 0,      transition: { type: 'spring', damping: 28, stiffness: 260 } },
  exit:    { x: '100%', transition: { duration: 0.25, ease: 'easeIn' } },
}

export const overlayVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit:    { opacity: 0, transition: { duration: 0.2 } },
}
