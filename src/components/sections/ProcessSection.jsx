import SectionHead from '@components/common/SectionHead'
import ScrollReveal from '@components/common/ScrollReveal'
import { PROCESS_STEPS } from '@constants'

const ProcessSection = () => (
  <section id="process" style={{ padding: 'clamp(60px, 9vw, 104px) 0' }}>
    <div className="max-w-wrap mx-auto px-7">
      <SectionHead
        title="Working together is the easy part"
        subtitle="Send me the gist, get directions back fast. No hand-holding required."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px]">
        {PROCESS_STEPS.map((step, i) => (
          <ScrollReveal key={step.number} delay={i * 0.1}>
            <div
              className="pt-[22px] group"
              style={{ borderTop: '2px solid rgba(246,244,238,0.10)', transition: 'border-color 0.2s ease' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = '#F5C20A')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(246,244,238,0.10)')}
            >
              <span className="font-mono text-[13px] text-amber tracking-[0.1em]">
                {step.number}
              </span>
              <h3 className="font-display font-extrabold text-[20px] mt-3 mb-2 tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="text-[15px] text-muted">{step.description}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
)

export default ProcessSection
