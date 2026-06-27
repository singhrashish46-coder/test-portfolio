/** SectionHead — Section title + optional subtitle, used in every section */
import ScrollReveal from './ScrollReveal'

const SectionHead = ({ title, subtitle, className = '' }) => (
  <div className={`flex justify-between items-end gap-8 mb-12 flex-wrap ${className}`}>
    <ScrollReveal>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
        <span
          aria-hidden="true"
          style={{
            display:      'inline-block',
            width:        '4px',
            borderRadius: '3px',
            alignSelf:    'stretch',
            minHeight:    '28px',
            marginTop:    '6px',
            background:   'linear-gradient(180deg, #F6F4EE, #F5C20A)',
            boxShadow:    '0 0 14px rgba(245,194,10,0.45)',
          }}
        />
        <h2
          className="title-shimmer font-display font-extrabold leading-[1.02] tracking-[-0.02em]"
          style={{ fontSize: 'clamp(30px, 4.4vw, 52px)' }}
        >
          {title}
        </h2>
      </div>
    </ScrollReveal>
    {subtitle && (
      <ScrollReveal delay={0.1}>
        <p className="text-muted max-w-[42ch] text-[17px]">{subtitle}</p>
      </ScrollReveal>
    )}
  </div>
)

export default SectionHead
