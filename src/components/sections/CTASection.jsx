import ScrollReveal from '@components/common/ScrollReveal'
import Eyebrow from '@components/common/Eyebrow'
import Button from '@components/common/Button'
import { BRAND } from '@constants'

const CTASection = () => (
  <section
    id="contact"
    style={{
      padding: 'clamp(70px, 10vw, 120px) 0',
      textAlign:  'center',
      background: 'radial-gradient(120% 120% at 50% 0%, rgba(245,194,10,0.10) 0%, #0A0F1E 58%)',
    }}
  >
    <div className="max-w-wrap mx-auto px-7">
      <ScrollReveal>
        <Eyebrow>Let's talk</Eyebrow>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <h2
          className="font-display font-extrabold tracking-[-0.02em] leading-[1.02] mx-auto mt-6 mb-7"
          style={{ fontSize: 'clamp(36px, 6vw, 76px)', maxWidth: '16ch' }}
        >
          Let's get you{' '}
          <em className="not-italic" style={{ color: '#F5C20A' }}>more clicks.</em>
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button variant="amber" href={`mailto:${BRAND.email}`}>
            Email me
          </Button>
          <Button variant="ghost" href={BRAND.upwork} target="_blank" rel="noopener noreferrer">
            Hire on Upwork
          </Button>
        </div>
      </ScrollReveal>
    </div>
  </section>
)

export default CTASection
