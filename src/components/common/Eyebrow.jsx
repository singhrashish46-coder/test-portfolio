/** Eyebrow label — uppercase mono amber tag above headings */
const Eyebrow = ({ children, className = '' }) => (
  <span
    className={`font-mono text-[12.5px] tracking-[0.14em] uppercase text-amber ${className}`}
  >
    {children}
  </span>
)

export default Eyebrow
