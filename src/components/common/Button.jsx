/**
 * Button — Two variants: amber (primary) and ghost (secondary)
 *
 * Usage:
 *   <Button variant="amber" href="mailto:...">Email me</Button>
 *   <Button variant="ghost" onClick={fn}>Hire on Upwork</Button>
 */

import { motion } from 'framer-motion'

const base =
  'inline-flex items-center gap-[9px] font-body font-semibold text-[15px] px-5 py-[11px] rounded-pill border transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-amber outline-none'

const variants = {
  amber: 'bg-amber text-[#1A1500] border-transparent hover:bg-[#FFD12B]',
  ghost: 'bg-transparent border-line text-paper hover:border-amber hover:text-amber',
}

const Button = ({
  children,
  variant = 'amber',
  href,
  onClick,
  type = 'button',
  className = '',
  ...rest
}) => {
  const cls = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        className={cls}
        whileHover={{ y: variant === 'amber' ? -2 : 0 }}
        transition={{ duration: 0.15 }}
        {...rest}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      className={cls}
      onClick={onClick}
      whileHover={{ y: variant === 'amber' ? -2 : 0 }}
      transition={{ duration: 0.15 }}
      {...rest}
    >
      {children}
    </motion.button>
  )
}

export default Button
