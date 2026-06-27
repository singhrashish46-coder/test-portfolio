/**
 * ProjectDrawer — Slide-in project detail panel
 *
 * Sections:
 *   1. Preview + Variants (thumbnails only) — variants are CLICKABLE, open lightbox
 *   2. Brief + Approach
 *   3. Results + YouTube proof
 *   4. Style + Tools
 *   CTA
 */

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { drawerVariants, overlayVariants } from '@animations/variants'
import { isValidYtUrl, ctrLabel } from '@utils/helpers'
import Button from '@components/common/Button'

// ─── YouTube icon SVG ────────────────────────────────────────────────────
const YtIcon = () => (
  <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
    <path
      d="M19.6 2.2A2.5 2.5 0 0017.8.4C16.3 0 10 0 10 0S3.7 0 2.2.4A2.5 2.5 0 00.4 2.2C0 3.7 0 7 0 7s0 3.3.4 4.8a2.5 2.5 0 001.8 1.8C3.7 14 10 14 10 14s6.3 0 7.8-.4a2.5 2.5 0 001.8-1.8C20 10.3 20 7 20 7s0-3.3-.4-4.8z"
      fill="white"
    />
    <polygon points="8,10 13,7 8,4" fill="#FF0000" />
  </svg>
)

// ─── Drawer divider ──────────────────────────────────────────────────────
const Divider = ({ accent = false }) => (
  <hr
    style={{
      border:    'none',
      borderTop: `1px solid ${accent ? 'rgba(245,194,10,0.22)' : 'rgba(246,244,238,0.10)'}`,
      margin:    0,
      flexShrink: 0,
    }}
  />
)

// ─── Section label ───────────────────────────────────────────────────────
const DLabel = ({ children }) => (
  <div
    className="font-mono text-[11.5px] tracking-[0.12em] uppercase text-amber pb-[10px]"
    style={{ borderBottom: '1px solid rgba(246,244,238,0.10)' }}
  >
    {children}
  </div>
)

// ─── Info box ────────────────────────────────────────────────────────────
const DBox = ({ title, children, className = '' }) => (
  <div
    className={`rounded-[10px] p-5 ${className}`}
    style={{
      background: 'rgba(255,255,255,0.04)',
      border:     '1px solid rgba(246,244,238,0.10)',
    }}
  >
    {title && (
      <h4 className="font-display font-bold text-[16px] mb-[10px]">{title}</h4>
    )}
    <p className="text-[14.5px] leading-[1.65]" style={{ color: '#B8BCCC' }}>{children}</p>
  </div>
)

// ─── Variant card — clickable ────────────────────────────────────────────
const VariantCard = ({ label, image, delay = 0, onClick }) => (
  <motion.div
    onClick={onClick}
    className={`sheen-el ${delay === 1 ? 'sheen-d2' : delay === 2 ? 'sheen-d3' : ''}`}
    whileHover={{ scale: 1.03, borderColor: 'rgba(245,194,10,0.5)' }}
    transition={{ duration: 0.18 }}
    style={{
      aspectRatio:    '16/9',
      borderRadius:   '9px',
      overflow:       'hidden',
      background:     'linear-gradient(135deg, #18223F, #0A0F1E)',
      border:         '1px solid rgba(246,244,238,0.10)',
      position:       'relative',
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'center',
      color:          '#3a4560',
      fontFamily:     '"Space Mono", monospace',
      fontSize:       '10px',
      textTransform:  'uppercase',
      letterSpacing:  '0.08em',
      cursor:         'pointer',
      boxShadow:      'none',
    }}
  >
    {image ? (
      <img src={image} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
    ) : label}

    {/* Hover label */}
    <motion.div
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1 }}
      style={{
        position:   'absolute',
        inset:      0,
        background: 'rgba(10,15,30,0.7)',
        display:    'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap:        '5px',
        fontSize:   '11px',
        color:      '#F5C20A',
        fontWeight: 'bold',
        letterSpacing: '0.06em',
      }}
    >
      <span>↗</span> Open {label}
    </motion.div>

    {/* Label badge top-left */}
    <div
      style={{
        position:     'absolute',
        top:          '8px',
        left:         '8px',
        background:   'rgba(10,15,30,0.85)',
        border:       '1px solid rgba(245,194,10,0.3)',
        borderRadius: '6px',
        padding:      '3px 8px',
        fontSize:     '9px',
        color:        '#F5C20A',
        fontWeight:   'bold',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        pointerEvents: 'none',
      }}
    >
      {label}
    </div>
  </motion.div>
)

// ─── Variant Lightbox ────────────────────────────────────────────────────
const VariantLightbox = ({ variant, label, onClose, onPrev, onNext, hasPrev, hasNext }) => (
  <AnimatePresence>
    {variant !== undefined && (
      <motion.div
        key="lightbox"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position:       'fixed',
          inset:          0,
          zIndex:         600,
          background:     'rgba(5,8,20,0.9)',
          backdropFilter: 'blur(12px)',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          padding:        '20px',
        }}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={e => e.stopPropagation()}
          style={{
            width:     '100%',
            maxWidth:  '860px',
            position:  'relative',
          }}
        >
          {/* Close + Label row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span
              className="font-mono text-[12px] tracking-[0.12em] uppercase"
              style={{
                background:   'rgba(245,194,10,0.12)',
                border:       '1px solid rgba(245,194,10,0.3)',
                color:        '#F5C20A',
                padding:      '4px 12px',
                borderRadius: '6px',
              }}
            >
              {label}
            </span>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(246,244,238,0.08)',
                border:     '1px solid rgba(246,244,238,0.12)',
                color:      '#F6F4EE',
                borderRadius: '50%',
                width:      '36px',
                height:     '36px',
                display:    'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor:     'pointer',
                fontSize:   '18px',
              }}
            >
              ✕
            </button>
          </div>

          {/* Image */}
          <div
            style={{
              aspectRatio:  '16/9',
              borderRadius: '12px',
              overflow:     'hidden',
              background:   'linear-gradient(135deg, #18223F, #0A0F1E)',
              border:       '1px solid rgba(245,194,10,0.2)',
              display:      'flex',
              alignItems:   'center',
              justifyContent: 'center',
              color:        '#46537a',
            }}
          >
            {variant ? (
              <img src={variant} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ textAlign: 'center', fontFamily: '"Space Mono", monospace', fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#46537a" strokeWidth="1.2" style={{ margin: '0 auto 10px' }}>
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <circle cx="9" cy="11" r="2"/>
                  <path d="M21 16l-5-4-6 6"/>
                </svg>
                <div>{label}</div>
                <div style={{ fontSize: '11px', marginTop: '4px', color: '#3a4560' }}>Drop 1280×720 here</div>
              </div>
            )}
          </div>

          {/* Prev / Next */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '16px' }}>
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              style={{
                background:   hasPrev ? 'rgba(246,244,238,0.06)' : 'transparent',
                border:       '1px solid rgba(246,244,238,0.10)',
                color:        hasPrev ? '#F6F4EE' : '#3a4560',
                padding:      '8px 20px',
                borderRadius: '999px',
                cursor:       hasPrev ? 'pointer' : 'not-allowed',
                fontFamily:   '"Space Mono", monospace',
                fontSize:     '12px',
                letterSpacing: '0.06em',
              }}
            >
              ← Prev
            </button>
            <button
              onClick={onNext}
              disabled={!hasNext}
              style={{
                background:   hasNext ? 'rgba(246,244,238,0.06)' : 'transparent',
                border:       '1px solid rgba(246,244,238,0.10)',
                color:        hasNext ? '#F6F4EE' : '#3a4560',
                padding:      '8px 20px',
                borderRadius: '999px',
                cursor:       hasNext ? 'pointer' : 'not-allowed',
                fontFamily:   '"Space Mono", monospace',
                fontSize:     '12px',
                letterSpacing: '0.06em',
              }}
            >
              Next →
            </button>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)

// ─── Before / After — animated product cards (branding only) ─────────────
//
// 4 self-contained cards, staggered mount, hover lift + glow.
// Each card owns its before + after; they never cross into thumbnails.
// To add a product → beforeAfter array in projects.js, no JSX edits needed.
//
// Animation layers:
//   1. staggerContainer  — parent orchestrates children stagger on mount
//   2. cardItem          — each card slides up + fades in
//   3. card whileHover   — lift + amber border glow
//   4. image whileHover  — inner image scales up slightly
//   5. arrow             — colour-pulse on card hover (via CSS var trick)

const baStagger = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.04 },
  },
}

const baCard = {
  hidden:  { opacity: 0, y: 28 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}

// Pill label sitting over each image panel
const BAPill = ({ kind }) => (
  <div
    className="font-mono"
    style={{
      position:      'absolute',
      bottom:        '10px',
      left:          '50%',
      transform:     'translateX(-50%)',
      zIndex:        3,
      fontSize:      '9.5px',
      fontWeight:    'bold',
      letterSpacing: '0.13em',
      textTransform: 'uppercase',
      padding:       '4px 12px',
      borderRadius:  '999px',
      whiteSpace:    'nowrap',
      pointerEvents: 'none',
      color:         kind === 'after' ? '#1A1500' : '#0A1A17',
      background:    kind === 'after' ? '#F5C20A' : '#1FD1B5',
      boxShadow:     kind === 'after'
                       ? '0 0 16px rgba(245,194,10,0.55)'
                       : '0 0 14px rgba(31,209,181,0.45)',
    }}
  >
    {kind === 'after' ? '✦ After' : 'Before'}
  </div>
)

// One image panel — click opens lightbox
const BAPanel = ({ src, kind, label, onOpen }) => (
  <motion.button
    type="button"
    onClick={onOpen}
    aria-label={`View ${label} — ${kind}`}
    initial={false}
    whileHover="hover"
    style={{
      position:     'relative',
      display:      'block',
      flex:         1,
      minWidth:     0,
      aspectRatio:  '1 / 1',
      borderRadius: '12px',
      overflow:     'hidden',
      background:   '#f8f8f8',
      cursor:       'zoom-in',
      padding:      0,
      border:       kind === 'after'
                      ? '1.5px solid rgba(245,194,10,0.5)'
                      : '1.5px solid rgba(246,244,238,0.12)',
      boxShadow:    kind === 'after'
                      ? '0 8px 28px rgba(0,0,0,0.35), 0 0 0 0px rgba(245,194,10,0)'
                      : '0 6px 22px rgba(0,0,0,0.28)',
    }}
  >
    {/* Image — zooms on panel hover */}
    <motion.img
      src={src}
      alt={`${label} — ${kind}`}
      loading="lazy"
      variants={{
        hover: { scale: 1.06, transition: { duration: 0.38, ease: 'easeOut' } },
      }}
      style={{
        width:      '100%',
        height:     '100%',
        objectFit: 'contain',
        display:    'block',
        transformOrigin: 'center center',
      }}
    />

    {/* Hover overlay */}
    <motion.div
      variants={{
        hover: { opacity: 1 },
      }}
      initial={{ opacity: 0 }}
      style={{
        position:       'absolute',
        inset:          0,
        background:     kind === 'after'
                          ? 'rgba(245,194,10,0.08)'
                          : 'rgba(31,209,181,0.07)',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        pointerEvents:  'none',
      }}
    >
      <span
        className="font-mono"
        style={{
          fontSize:      '11px',
          letterSpacing: '0.08em',
          color:         kind === 'after' ? '#F5C20A' : '#1FD1B5',
          fontWeight:    'bold',
          textTransform: 'uppercase',
          background:    'rgba(10,15,30,0.72)',
          padding:       '5px 13px',
          borderRadius:  '999px',
        }}
      >
        ↗ Enlarge
      </span>
    </motion.div>

    <BAPill kind={kind} />
  </motion.button>
)

// Animated arrow between panels — pulses on card hover
const BAArrow = () => (
  <motion.div
    variants={{
      rest:  { color: 'rgba(245,194,10,0.35)', x: 0 },
      hover: { color: '#F5C20A',               x: 3 },
    }}
    transition={{ duration: 0.22 }}
    style={{
      flexShrink:    0,
      fontSize:      '20px',
      fontWeight:    'bold',
      fontFamily:    '"Space Mono", monospace',
      lineHeight:    1,
      userSelect:    'none',
      pointerEvents: 'none',
    }}
    aria-hidden
  >
    →
  </motion.div>
)

// One complete product card — self-contained, fully animated
const BAProductCard = ({ pair, index, onOpen }) => (
  <motion.div
    variants={baCard}
    initial="rest"
    whileHover="hover"
    style={{
      position:     'relative',
      borderRadius: '14px',
      padding:      '20px',
      background:   'rgba(255,255,255,0.035)',
      border:       '1px solid rgba(246,244,238,0.10)',
      overflow:     'hidden',
      cursor:       'default',
    }}
  >
    {/* Hover border glow */}
    <motion.div
      variants={{
        rest:  { opacity: 0 },
        hover: { opacity: 1 },
      }}
      transition={{ duration: 0.25 }}
      style={{
        position:     'absolute',
        inset:        0,
        borderRadius: '14px',
        border:       '1px solid rgba(245,194,10,0.42)',
        boxShadow:    '0 0 32px -8px rgba(245,194,10,0.22)',
        pointerEvents: 'none',
        zIndex:       1,
      }}
    />

    {/* Amber left accent bar */}
    <motion.div
      variants={{
        rest:  { scaleY: 0.5, opacity: 0.35 },
        hover: { scaleY: 1,   opacity: 1 },
      }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      style={{
        position:      'absolute',
        top:           '20px',
        bottom:        '20px',
        left:          0,
        width:         '3px',
        background:    'linear-gradient(180deg, #F5C20A 0%, rgba(245,194,10,0.3) 100%)',
        borderRadius:  '0 3px 3px 0',
        transformOrigin: 'top',
        zIndex:        2,
      }}
    />

    {/* Card header — index number + product label */}
    <div
      style={{
        display:      'flex',
        alignItems:   'baseline',
        gap:          '12px',
        marginBottom: '16px',
        paddingLeft:  '12px',
        position:     'relative',
        zIndex:       2,
      }}
    >
      <span
        className="font-display font-extrabold"
        style={{
          fontSize:      '11px',
          letterSpacing: '0.08em',
          color:         'rgba(245,194,10,0.4)',
          userSelect:    'none',
          lineHeight:    1,
          paddingTop:    '2px',
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <span
        className="font-display font-bold"
        style={{ fontSize: '15px', color: '#F6F4EE', lineHeight: 1 }}
      >
        {pair.label}
      </span>
      <span style={{ flex: 1, height: '1px', background: 'rgba(246,244,238,0.08)', alignSelf: 'center' }} />
      <span
        className="font-mono"
        style={{ fontSize: '9.5px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3a4560' }}
      >
        tap to enlarge ↗
      </span>
    </div>

    {/* Before → After image row */}
    <div
      style={{
        display:    'flex',
        alignItems: 'center',
        gap:        '10px',
        position:   'relative',
        zIndex:     2,
      }}
    >
      <BAPanel
        src={pair.before}
        kind="before"
        label={pair.label}
        onOpen={() => onOpen({ src: pair.before, label: `${pair.label} · Before` })}
      />
      <BAArrow />
      <BAPanel
        src={pair.after}
        kind="after"
        label={pair.label}
        onOpen={() => onOpen({ src: pair.after, label: `${pair.label} · After` })}
      />
    </div>
  </motion.div>
)

// ─── Generic image lightbox (used by Before/After) ───────────────────────
const ImageLightbox = ({ data, onClose }) => (
  <AnimatePresence>
    {data && (
      <motion.div
        key="img-lightbox"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position:       'fixed',
          inset:          0,
          zIndex:         600,
          background:     'rgba(5,8,20,0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          padding:        '20px',
        }}
      >
        <motion.div
          initial={{ scale: 0.92, y: 18 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.92, y: 18 }}
          onClick={e => e.stopPropagation()}
          style={{ width: '100%', maxWidth: '720px', position: 'relative' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span
              className="font-mono text-[12px] tracking-[0.12em] uppercase"
              style={{
                background:   'rgba(245,194,10,0.12)',
                border:       '1px solid rgba(245,194,10,0.3)',
                color:        '#F5C20A',
                padding:      '4px 12px',
                borderRadius: '6px',
              }}
            >
              {data.label}
            </span>
            <button
              onClick={onClose}
              aria-label="Close image"
              style={{
                background:     'rgba(246,244,238,0.08)',
                border:         '1px solid rgba(246,244,238,0.12)',
                color:          '#F6F4EE',
                borderRadius:   '50%',
                width:          '36px',
                height:         '36px',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                cursor:         'pointer',
                fontSize:       '18px',
              }}
            >
              ✕
            </button>
          </div>
          <div style={{ borderRadius: '14px', overflow: 'hidden', background: '#ffffff', border: '1px solid rgba(245,194,10,0.2)' }}>
            <img
              src={data.src}
              alt={data.label}
              style={{ width: '100%', height: 'auto', maxHeight: '78vh', objectFit: 'contain', display: 'block' }}
            />
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)

// ─── Metric tile ─────────────────────────────────────────────────────────
const MetricTile = ({ value, label, color = 'muted' }) => {
  const colorMap = {
    amber: '#F5C20A',
    teal:  '#1FD1B5',
    muted: '#8E93A8',
  }

  return (
    <div
      className="rounded-[10px] p-[18px] text-center"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border:     '1px solid rgba(246,244,238,0.10)',
      }}
    >
      <div
        className="font-display font-extrabold leading-none mb-1"
        style={{
          fontSize: color === 'muted' ? '22px' : '28px',
          color:    colorMap[color],
        }}
      >
        {value}
      </div>
      <div
        className="font-mono text-[10.5px] uppercase tracking-[0.10em]"
        style={{ color: '#8E93A8' }}
      >
        {label}
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────
const ProjectDrawer = ({ project, onClose }) => {
  const isOpen = Boolean(project)
  // lightboxIdx: null = closed, 0/1/2 = variant A/B/C
  const [lightboxIdx, setLightboxIdx] = useState(null)
  // imgLightbox: null = closed, { src, label } = open (Before/After images)
  const [imgLightbox, setImgLightbox] = useState(null)

  // Lock body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Escape key
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') {
        if (imgLightbox)            setImgLightbox(null)
        else if (lightboxIdx !== null) setLightboxIdx(null)
        else                        onClose()
      }
      if (e.key === 'ArrowRight' && lightboxIdx !== null) setLightboxIdx(i => Math.min(i + 1, 2))
      if (e.key === 'ArrowLeft'  && lightboxIdx !== null) setLightboxIdx(i => Math.max(i - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, lightboxIdx, imgLightbox])

  const showVariants    = project?.category === 'thumbnails'
  const showBeforeAfter = project?.beforeAfter?.length > 0
  const showYt          = project && isValidYtUrl(project.ytUrl)
  const variants        = project?.variants || [null, null, null]

  const VARIANT_LABELS = ['Variant A', 'Variant B', 'Variant C']

  return (
    <>
      <AnimatePresence>
        {isOpen && project && (
          <>
            {/* ─── Backdrop overlay ──────────────────────────────── */}
            <motion.div
              key="overlay"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={overlayVariants}
              onClick={onClose}
              style={{
                position:       'fixed',
                inset:          0,
                zIndex:         500,
                background:     'rgba(5,8,20,0.72)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
              }}
            />

            {/* ─── Drawer panel ──────────────────────────────────── */}
            <motion.div
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label={`Project: ${project.title}`}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={drawerVariants}
              style={{
                position:   'fixed',
                top:        0,
                right:      0,
                bottom:     0,
                zIndex:     501,
                width:      'min(680px, 100vw)',
                background: '#121829',
                borderLeft: '1px solid rgba(245,194,10,0.14)',
                boxShadow:  '-8px 0 40px rgba(0,0,0,0.5)',
                overflowY:  'auto',
                display:    'flex',
                flexDirection: 'column',
              }}
            >
              {/* ─── Sticky header ──────────────────────────────── */}
              <div
                style={{
                  position:     'sticky',
                  top:          0,
                  zIndex:       10,
                  display:      'flex',
                  alignItems:   'center',
                  justifyContent: 'space-between',
                  padding:      '18px 26px',
                  background:   '#121829',
                  borderBottom: '1px solid rgba(246,244,238,0.10)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className="font-mono text-[12px] tracking-[0.12em] uppercase text-amber">
                    {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                  </span>
                  {project.subcategory && (
                    <span
                      className="font-mono text-[10px] tracking-[0.08em] uppercase"
                      style={{
                        color:        '#1FD1B5',
                        background:   'rgba(31,209,181,0.10)',
                        border:       '1px solid rgba(31,209,181,0.2)',
                        padding:      '2px 8px',
                        borderRadius: '4px',
                      }}
                    >
                      {project.subcategory}
                    </span>
                  )}
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close project"
                  className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-[20px] text-paper transition-colors duration-200 hover:text-amber"
                  style={{
                    border:     '1px solid rgba(246,244,238,0.10)',
                    background: 'none',
                  }}
                >
                  ✕
                </button>
              </div>

              {/* ─── Body ───────────────────────────────────────── */}
              <div
                style={{
                  padding:       '28px 26px 60px',
                  display:       'flex',
                  flexDirection: 'column',
                  gap:           '36px',
                }}
              >

                {/* ── SECTION 1: Preview ────────────────────────── */}
                <div className="flex flex-col gap-[14px]">
                  <DLabel>Preview</DLabel>
                  <div
                    className="sheen-el"
                    style={{
                      aspectRatio: '16/9',
                      borderRadius: '12px',
                      overflow:     'hidden',
                      background:   'linear-gradient(135deg, #18223F, #0A0F1E)',
                      border:       '1px solid rgba(246,244,238,0.10)',
                      display:      'flex',
                      flexDirection: 'column',
                      alignItems:   'center',
                      justifyContent: 'center',
                      gap:          '8px',
                      color:        '#46537a',
                    }}
                  >
                    {project.image ? (
                      <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <>
                        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#46537a" strokeWidth="1.2">
                          <rect x="3" y="5" width="18" height="14" rx="2"/>
                          <circle cx="9" cy="11" r="2"/>
                          <path d="M21 16l-5-4-6 6"/>
                        </svg>
                        <span className="font-display font-extrabold text-[28px] tracking-[-0.02em]" style={{ color: '#46537a' }}>
                          {project.title}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em]" style={{ color: '#3a4560' }}>
                          {project.channel}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* ── Before & after — 4 animated product cards (branding only) ── */}
                {showBeforeAfter && (
                  <div className="flex flex-col gap-[18px]">
                    <DLabel>Before &amp; after</DLabel>
                    <motion.div
                      variants={baStagger}
                      initial="hidden"
                      animate="visible"
                      className="flex flex-col gap-[14px]"
                    >
                      {project.beforeAfter.map((pair, i) => (
                        <BAProductCard
                          key={pair.label}
                          pair={pair}
                          index={i}
                          onOpen={setImgLightbox}
                        />
                      ))}
                    </motion.div>
                  </div>
                )}

                {/* ── Variants strip (thumbnails only) ──────────── */}
                {showVariants && (
                  <div className="flex flex-col gap-[14px]">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <DLabel>Concept variants</DLabel>
                      <span
                        className="font-mono text-[10px] tracking-[0.08em] uppercase"
                        style={{ color: '#5b6488', marginBottom: '10px' }}
                      >
                        Click to open ↗
                      </span>
                    </div>
                    <div
                      style={{
                        display:             'grid',
                        gridTemplateColumns: 'repeat(3,1fr)',
                        gap:                 '12px',
                      }}
                    >
                      {[0, 1, 2].map(i => (
                        <VariantCard
                          key={i}
                          label={VARIANT_LABELS[i]}
                          image={variants[i]}
                          delay={i}
                          onClick={() => setLightboxIdx(i)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* ── DIVIDER 1 ──────────────────────────────────── */}
                <Divider accent />

                {/* ── SECTION 2: Brief + Approach ────────────────── */}
                <div className="flex flex-col gap-[14px]">
                  <DLabel>Project breakdown</DLabel>
                  <div
                    style={{
                      display:             'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap:                 '16px',
                    }}
                    className="max-sm:grid-cols-1"
                  >
                    <DBox title="The brief">{project.brief}</DBox>
                    <DBox title="The approach">{project.approach}</DBox>
                  </div>
                </div>

                {/* ── DIVIDER 2 ──────────────────────────────────── */}
                <Divider accent />

                {/* ── SECTION 3: Results + YT proof ──────────────── */}
                <div className="flex flex-col gap-[14px]">
                  <DLabel>Results</DLabel>

                  <div
                    style={{
                      display:             'grid',
                      gridTemplateColumns: 'repeat(3,1fr)',
                      gap:                 '12px',
                    }}
                  >
                    <MetricTile
                      value={project.ctrBefore}
                      label={ctrLabel(project.ctrBefore, 'before')}
                      color="teal"
                    />
                    <MetricTile
                      value={project.ctrAfter}
                      label={ctrLabel(project.ctrAfter, 'after')}
                      color="amber"
                    />
                    <MetricTile
                      value={project.views}
                      label={project.stat3}
                      color="muted"
                    />
                  </div>

                  {showYt && (
                    <div
                      className="flex items-center gap-4 rounded-[10px] p-4 mt-1"
                      style={{
                        background: 'rgba(255,0,0,0.06)',
                        border:     '1px solid rgba(255,60,60,0.18)',
                      }}
                    >
                      <div className="w-10 h-10 rounded-[8px] bg-[#FF0000] flex items-center justify-center flex-none">
                        <YtIcon />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[10.5px] tracking-[0.12em] uppercase mb-[3px]" style={{ color: '#ff6b6b' }}>
                          Live on YouTube · verified result
                        </p>
                        <p className="font-display font-bold text-[15px] overflow-hidden text-ellipsis whitespace-nowrap" style={{ color: '#F6F4EE' }}>
                          {project.ytTitle}
                        </p>
                      </div>
                      <a
                        href={project.ytUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[12px] font-bold tracking-[0.06em] px-4 py-2 rounded-pill whitespace-nowrap transition-colors duration-200 hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]"
                        style={{
                          border: '1px solid rgba(255,60,60,0.4)',
                          color:  '#ff6b6b',
                          textDecoration: 'none',
                          flexShrink: 0,
                        }}
                      >
                        Watch ↗
                      </a>
                    </div>
                  )}
                </div>

                {/* ── DIVIDER 3 ──────────────────────────────────── */}
                <Divider />

                {/* ── SECTION 4: Style + Tools ───────────────────── */}
                <div className="flex flex-col gap-[14px]">
                  <DLabel>Style direction</DLabel>
                  <DBox className="mb-4">{project.style}</DBox>

                  <DLabel>Tools used</DLabel>
                  <div className="flex flex-wrap gap-[9px]">
                    {project.tools.map(tool => (
                      <span
                        key={tool}
                        className="font-mono text-[12px] tracking-[0.06em] px-[13px] py-[7px] rounded-pill"
                        style={{
                          border: '1px solid rgba(246,244,238,0.10)',
                          color:  '#8E93A8',
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ── Drawer CTA ─────────────────────────────────── */}
                <div
                  className="flex items-center justify-between flex-wrap gap-4"
                  style={{
                    borderTop:  '1px solid rgba(246,244,238,0.10)',
                    paddingTop: '28px',
                  }}
                >
                  <p className="text-[15px] text-muted max-w-[32ch]">
                    Want something like this for your channel?
                  </p>
                  <Button
                    variant="amber"
                    href="/#contact"
                    className="text-[14px] !py-[10px] !px-5"
                    onClick={onClose}
                  >
                    Start a project →
                  </Button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ─── Variant Lightbox (above drawer, z-index 600) ─────────── */}
      {lightboxIdx !== null && project && (
        <VariantLightbox
          variant={variants[lightboxIdx]}
          label={VARIANT_LABELS[lightboxIdx]}
          onClose={() => setLightboxIdx(null)}
          onPrev={() => setLightboxIdx(i => Math.max(i - 1, 0))}
          onNext={() => setLightboxIdx(i => Math.min(i + 1, 2))}
          hasPrev={lightboxIdx > 0}
          hasNext={lightboxIdx < 2}
        />
      )}

      {/* ─── Image Lightbox for Before/After (z-index 600) ────────── */}
      <ImageLightbox data={imgLightbox} onClose={() => setImgLightbox(null)} />
    </>
  )
}

export default ProjectDrawer
