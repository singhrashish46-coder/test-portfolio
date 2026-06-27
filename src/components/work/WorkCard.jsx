/**
 * WorkCard — Portfolio project card
 *
 * Hover: reveals CTR metrics + "View project" amber pill
 * Click: calls onOpen(project) to open the ProjectDrawer
 */

import { motion } from 'framer-motion'
import { capitalise } from '@utils/helpers'

// ─── Per-category placeholder icons (SVG paths) ──────────────────────────
const PlaceholderIcon = ({ category }) => {
  if (category === 'video') {
    return (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    )
  }
  if (category === 'decks') {
    return (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="3" y="4" width="18" height="13" rx="1.5" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    )
  }
  if (category === 'branding') {
    return (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12h8M12 8v8" />
      </svg>
    )
  }
  // thumbnails (default)
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M21 16l-5-4-6 6" />
    </svg>
  )
}

const WorkCard = ({ project, onOpen }) => {
  const hasBefore = project.ctrBefore && project.ctrBefore !== project.ctrAfter

  return (
    <motion.article
      className="work-card rounded-card overflow-hidden cursor-pointer"
      style={{
        border:     '1px solid rgba(246,244,238,0.10)',
        background: '#121829',
        position:   'relative',
      }}
      initial="rest"
      whileHover="hover"
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onOpen(project)}
      aria-label={`Open project: ${project.title}`}
    >
      {/* ─── Thumbnail placeholder ──────────────────────────────── */}
      <motion.div
        className="sheen-el"
        style={{
          aspectRatio: '16/9',
          display:     'flex',
          flexDirection: 'column',
          alignItems:  'center',
          justifyContent: 'center',
          gap:         '6px',
          background:  'linear-gradient(135deg, #18223F 0%, #0D1428 60%, #0A0F1E 100%)',
          color:       '#5b6488',
        }}
        variants={{
          rest:  { boxShadow: 'none' },
          hover: { boxShadow: '0 0 38px -10px rgba(245,194,10,0.4)' },
        }}
        transition={{ duration: 0.25 }}
      >
        {project.isNew && (
          <span className="work-card-new-badge" aria-label="Newly added project">
            ✦ New
          </span>
        )}
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
          />
        ) : (
          <>
            <div style={{ opacity: 0.5 }}>
              <PlaceholderIcon category={project.category} />
            </div>
            <span
              className="font-mono text-[11px] tracking-[0.08em] uppercase"
              style={{ color: '#5b6488' }}
            >
              {project.category === 'thumbnails' ? 'drop 1280×720' :
               project.category === 'video'      ? 'drop video still' :
               project.category === 'decks'      ? 'drop slide' : 'drop image'}
            </span>
          </>
        )}
      </motion.div>

      {/* ─── Hover reveal overlay ───────────────────────────────── */}
      <motion.div
        style={{
          position:   'absolute',
          top: 0, left: 0, right: 0,
          height:     'calc(100% - 54px)',
          display:    'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap:        '4px',
          background: 'linear-gradient(180deg, rgba(10,15,30,0.82), rgba(10,15,30,0.95))',
          fontFamily: '"Space Mono", monospace',
        }}
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.25 }}
      >
        {/* CTR row */}
        <div className="flex items-baseline gap-3">
          {hasBefore && (
            <>
              <span
                className="text-[17px] line-through"
                style={{ color: '#1FD1B5' }}
              >
                {project.ctrBefore}
              </span>
              <span className="text-[20px] text-muted">→</span>
            </>
          )}
          <span className="font-bold text-[32px] text-amber">{project.ctrAfter}</span>
        </div>
        <span
          className="text-[10.5px] tracking-[0.12em] uppercase text-muted mt-[2px]"
        >
          {project.category === 'thumbnails' ? 'Click-through rate' :
           project.category === 'video'      ? project.ctrBefore.includes('+') ? 'View duration lift' : 'Retention' :
           'Result'}
        </span>

        {/* View project pill */}
        <motion.span
          className="absolute bottom-[14px] font-mono text-[11.5px] font-bold tracking-[0.08em] uppercase flex items-center gap-[7px]"
          style={{
            color:        '#1A1500',
            background:   '#F5C20A',
            padding:      '7px 16px',
            borderRadius: '999px',
            boxShadow:    '0 0 20px rgba(245,194,10,0.5)',
          }}
          variants={{ rest: { y: 4 }, hover: { y: 0 } }}
          transition={{ duration: 0.2 }}
        >
          View project <span>↗</span>
        </motion.span>
      </motion.div>

      {/* ─── Card footer ────────────────────────────────────────── */}
      <motion.div
        className="flex justify-between items-center gap-3 px-[18px] py-[14px]"
        variants={{
          rest:  { borderColor: 'transparent' },
          hover: { borderColor: 'rgba(245,194,10,0.5)' },
        }}
        style={{ borderTop: '1px solid rgba(246,244,238,0.07)' }}
      >
        <span
          className="font-display font-bold text-[16px] leading-tight"
          style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
        >
          {project.title}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted whitespace-nowrap">
          {capitalise(project.category)}
        </span>
      </motion.div>

      {/* Hover border glow (outer) */}
      <motion.div
        style={{
          position: 'absolute', inset: 0, borderRadius: '14px',
          pointerEvents: 'none', border: '1px solid transparent',
        }}
        variants={{
          rest:  { borderColor: 'rgba(246,244,238,0.10)', boxShadow: 'none' },
          hover: { borderColor: 'rgba(245,194,10,0.5)',   boxShadow: '0 18px 50px rgba(0,0,0,0.5), 0 0 38px -10px rgba(245,194,10,0.4)' },
        }}
        transition={{ duration: 0.25 }}
      />
    </motion.article>
  )
}

export default WorkCard
