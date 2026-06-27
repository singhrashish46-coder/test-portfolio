/**
 * Hero — Production-level responsive hero section
 *
 * Layout:
 *   Desktop  (≥1024px) — Two-column: copy left · [mascot-aside + card] right
 *   Tablet   (768–1023px) — Two-column: copy left · card right (no aside)
 *   Mobile   (<768px)  — Single column: copy → CTA → card (native mobile)
 */

import { motion } from 'framer-motion'
import { heroText, heroVisual } from '@animations/variants'
import Button from '@components/common/Button'
import Eyebrow from '@components/common/Eyebrow'
import { TRUST_CHIPS } from '@constants'

const MASCOT_TRAITS = [
  'Chaotic', 'Sarcastic', 'Genius', 'Pretends to be dumb', 'Gets the job done',
]

export default function Hero() {
  return (
    <section id="top" className="hs">
      <div className="hs-wrap">
        <div className="hs-grid">

          {/* ══════════════════════════════════════════════════════════
              LEFT COLUMN — Hero copy
              (first in DOM = renders first on mobile automatically)
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="hs-copy"
            initial="hidden"
            animate="visible"
            variants={heroText}
          >
            <Eyebrow>Thumbnail &amp; channel design · Top Rated on Upwork</Eyebrow>

            <h1 className="hs-h1 font-display font-extrabold">
              You get{' '}
              <em className="not-italic" style={{ color: '#F5C20A' }}>
                0.3 seconds.
              </em>
              <br />
              I make them count.
            </h1>

            <p className="hs-body" style={{ color: '#D8D6CF' }}>
              I design thumbnails and channel identities that earn the click — for
              YouTubers who'd rather grow than guess.
            </p>

            <div className="hs-actions">
              <Button variant="amber" href="/#work">See the work →</Button>
              <Button variant="ghost" href="/#contact">Start a project</Button>
            </div>

            <div className="hs-trust-block">
              <p className="hs-trust-label font-mono tracking-[0.12em] uppercase">
                Designing for creators like
              </p>
              <div className="hs-chips">
                {TRUST_CHIPS.map(chip => (
                  <span key={chip} className="hs-chip">{chip}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ══════════════════════════════════════════════════════════
              RIGHT COLUMN — Mascot visual
              (second in DOM = stacks below copy on mobile)
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="hs-visual"
            initial="hidden"
            animate="visible"
            variants={heroVisual}
          >
            {/* ── Composition: mascot-aside (desktop) + showcase card ── */}
            <div className="hs-comp">

              {/* ── Mascot aside — desktop ≥1024px only ─────────────── */}
              {/* Uses CSS mask to blend seamlessly into the card */}
              <div className="hs-aside" aria-hidden="true">
                <img
                  src="/assets/mascot.png"
                  alt=""
                  className="hs-aside-img"
                  draggable="false"
                />
              </div>

              {/* ── Showcase card ─────────────────────────────────────── */}
              <div className="hs-card">

                {/* "The Mascot" badge */}
                <span className="hs-badge" aria-hidden="true">The Mascot</span>

                {/* Floating mascot image */}
                <motion.img
                  src="/assets/mascot.png"
                  alt="The Stupidesigner Mascot — chaotic, sarcastic, genius, gets the job done"
                  className="hs-card-img"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  draggable="false"
                />

                {/* Edge-blend gradient */}
                <div className="hs-fade" aria-hidden="true" />

                {/* Amber ambient glow */}
                <div className="hs-glow" aria-hidden="true" />

                {/* Floating stats mini-card — desktop only */}
                <div className="hs-stats" aria-hidden="true">
                  <div className="hs-stat">
                    <b className="hs-stat-val">100%</b>
                    <span className="hs-stat-key">Job Success</span>
                  </div>
                  <div className="hs-stat-sep" />
                  <div className="hs-stat">
                    <b className="hs-stat-val">4+</b>
                    <span className="hs-stat-key">Years</span>
                  </div>
                  <div className="hs-stat-sep" />
                  <div className="hs-stat">
                    <b className="hs-stat-val">Top</b>
                    <span className="hs-stat-key">Rated</span>
                  </div>
                </div>

              </div>
            </div>

            {/* ── Trait pills ──────────────────────────────────────── */}
            <div className="hs-traits">
              {MASCOT_TRAITS.map(t => (
                <span key={t} className="hs-trait">{t}</span>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
