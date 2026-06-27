/**
 * Navbar — Sticky top nav with hamburger on mobile
 * Desktop: logo left + links + CTA button right
 * Mobile:  logo left + hamburger right → slide-down menu
 */

import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@components/common/Button'
import { NAV_LINKS } from '@constants'

const Navbar = () => {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [location])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <header className="nav-header" data-scrolled={scrolled ? 'true' : 'false'}>

      <div className="nav-inner max-w-wrap mx-auto">

        {/* ─── Brand ───────────────────────────────────────── */}
        <Link to="/" className="nav-brand" aria-label="Stupidesigner home">
          <img
            src="/assets/logo.png"
            alt="Stupidesigner"
            className="nav-logo"
          />
        </Link>

        {/* ─── Desktop links ────────────────────────────────── */}
        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="amber"
            href="/#contact"
            className="nav-cta"
          >
            Start a project
          </Button>
        </nav>

        {/* ─── Mobile hamburger ─────────────────────────────── */}
        <button
          className="nav-burger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen
            ? <HiX size={22} aria-hidden="true" />
            : <HiMenuAlt3 size={22} aria-hidden="true" />}
        </button>
      </div>

      {/* ─── Mobile slide-down menu ────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="mobile-nav"
            className="nav-mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{   opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="nav-mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="nav-mobile-cta">
              <Button
                variant="amber"
                href="/#contact"
                onClick={() => setMenuOpen(false)}
              >
                Start a project
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

    </header>
  )
}

export default Navbar
