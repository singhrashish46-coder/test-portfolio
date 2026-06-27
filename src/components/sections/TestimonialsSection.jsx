import SectionHead from '@components/common/SectionHead'
import ScrollReveal from '@components/common/ScrollReveal'
import { TESTIMONIALS } from '@constants'

const TestimonialsSection = () => (
  <section
    id="words"
    style={{
      padding:    '104px 0',
      background: 'linear-gradient(180deg, #070A14, #0A0F1E)',
    }}
  >
    <div className="max-w-wrap mx-auto px-7">
      <SectionHead
        title="What clients say"
        subtitle="Swap these with real quotes — ideally with the channel name and a result attached."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[22px]">
        {TESTIMONIALS.map((t, i) => (
          <ScrollReveal key={i} delay={i * 0.12}>
            <div
              className="rounded-card p-[30px]"
              style={{
                border:     '1px solid rgba(246,244,238,0.10)',
                background: '#121829',
              }}
            >
              <div className="text-amber tracking-[3px] mb-4">
                {'★'.repeat(t.stars)}
              </div>
              <p className="text-[16px] mb-5" style={{ color: '#E2E0D9' }}>
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex-none"
                  style={{
                    background: 'linear-gradient(135deg, #F5C20A, #7a5f00)',
                  }}
                />
                <div>
                  <div className="font-semibold text-[15px]">{t.name}</div>
                  <div className="text-[13px] text-muted">{t.role}</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
)

export default TestimonialsSection
