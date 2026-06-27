import ScrollReveal from '@components/common/ScrollReveal'
import { PROOF_STATS } from '@constants'

const ProofBar = () => (
  <section
    style={{
      borderTop:    '1px solid rgba(246,244,238,0.10)',
      borderBottom: '1px solid rgba(246,244,238,0.10)',
      padding: '42px 0',
    }}
  >
    <div className="max-w-wrap mx-auto px-7 grid grid-cols-2 md:grid-cols-4 gap-6">
      {PROOF_STATS.map((s, i) => (
        <ScrollReveal key={s.desc} delay={i * 0.1}>
          <div>
            <div
              className="font-display font-extrabold leading-none text-paper"
              style={{ fontSize: 'clamp(34px, 4vw, 52px)' }}
            >
              {s.num}
              <b className="text-amber">{s.suffix}</b>
            </div>
            <p className="text-[14px] text-muted mt-2">{s.desc}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  </section>
)

export default ProofBar
