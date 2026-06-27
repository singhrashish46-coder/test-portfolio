import { useState } from 'react'
import { useAppContext } from '@contexts/AppContext'
import SectionHead from '@components/common/SectionHead'
import ScrollReveal from '@components/common/ScrollReveal'
import FilterBar from '@components/work/FilterBar'
import WorkCard from '@components/work/WorkCard'
import ProjectDrawer from '@components/work/ProjectDrawer'
import projects from '@data/projects'

// How many cards to show before "See all"
const DEFAULT_VISIBLE = 6

const WorkSection = () => {
  const { activeFilter, setActiveFilter, drawerProject, openDrawer, closeDrawer } =
    useAppContext()
  const [activeSub, setActiveSub]   = useState('all')
  const [showAll,   setShowAll]     = useState(false)

  const handleCategoryChange = (id) => {
    setActiveFilter(id)
    setActiveSub('all')
    setShowAll(false)
  }

  const handleSubChange = (id) => {
    setActiveSub(id)
    setShowAll(false)
  }

  const filtered = projects
    .filter(p => activeFilter === 'all' || p.category === activeFilter)
    .filter(p => {
      if (activeFilter !== 'thumbnails' || activeSub === 'all') return true
      return p.subcategory === activeSub
    })

  const visible    = showAll ? filtered : filtered.slice(0, DEFAULT_VISIBLE)
  const hasMore    = filtered.length > DEFAULT_VISIBLE

  return (
    <section id="work" style={{ padding: 'clamp(60px, 9vw, 104px) 0', overflow: 'hidden' }}>
      {/* ── Container: px clamp keeps cards from touching screen edge ── */}
      <div
        className="work-inner"
        style={{
          maxWidth:  '1180px',
          margin:    '0 auto',
          padding:   '0 clamp(16px, 4vw, 40px)',
          boxSizing: 'border-box',
          width:     '100%',
        }}
      >
        <SectionHead
          title="Selected work"
          subtitle="A few that earned their click. Hover any card to see what it did."
        />

        <ScrollReveal>
          <FilterBar
            active={activeFilter}
            subActive={activeSub}
            onChange={handleCategoryChange}
            onSubChange={handleSubChange}
          />
        </ScrollReveal>

        {/* ─── Grid ───────────────────────────────────────────────── */}
        <div className="work-grid">
          {visible.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.06}>
              <WorkCard project={project} onOpen={openDrawer} />
            </ScrollReveal>
          ))}
        </div>

        {/* ─── See all / Show less toggle ──────────────────────── */}
        {hasMore && (
          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button
              onClick={() => setShowAll(s => !s)}
              style={{
                fontFamily:    '"Space Mono", monospace',
                fontSize:      '13px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color:         showAll ? '#8E93A8' : '#F5C20A',
                background:    'transparent',
                border:        `1px solid ${showAll ? 'rgba(246,244,238,0.12)' : 'rgba(245,194,10,0.4)'}`,
                padding:       '11px 28px',
                borderRadius:  '999px',
                cursor:        'pointer',
                transition:    'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = showAll
                  ? 'rgba(246,244,238,0.06)'
                  : 'rgba(245,194,10,0.10)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
              }}
            >
              {showAll
                ? `↑ Show less`
                : `See all ${filtered.length} projects ↓`}
            </button>
          </div>
        )}

        {/* ─── Empty state ─────────────────────────────────────── */}
        {filtered.length === 0 && (
          <div
            style={{
              textAlign:  'center',
              padding:    '60px 0',
              color:      '#8E93A8',
              fontFamily: '"Space Mono", monospace',
              fontSize:   '13px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            No projects in this category yet
          </div>
        )}
      </div>

      <ProjectDrawer project={drawerProject} onClose={closeDrawer} />
    </section>
  )
}

export default WorkSection
