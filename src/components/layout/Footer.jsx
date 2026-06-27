import { Link } from 'react-router-dom'
import { NAV_LINKS, BRAND } from '@constants'

const Footer = () => (
  <footer
    style={{ borderTop: '1px solid rgba(246,244,238,0.10)', padding: 'clamp(36px, 5vw, 44px) 0 60px' }}
  >
    <div className="max-w-wrap mx-auto px-7">

      {/* ─── Top row ──────────────────────────────────────────────── */}
      <div className="footer-top flex justify-between items-start gap-8 flex-wrap">
        <div>
          <Link
            to="/"
            className="brand-wordmark font-display font-extrabold text-[22px] tracking-[-0.02em]"
          >
            <span className="brand-s">S</span>
            <span className="brand-rest">tupidesigner</span>
          </Link>
          <p className="font-mono text-[13px] text-muted mt-2">{BRAND.tagline}</p>
        </div>

        <nav className="footer-nav flex gap-7 flex-wrap">
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14.5px] text-muted hover:text-amber transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#contact"
            className="text-[14.5px] text-muted hover:text-amber transition-colors duration-200"
          >
            Contact
          </a>
        </nav>
      </div>

      {/* ─── Bottom row ───────────────────────────────────────────── */}
      <div
        className="flex justify-between flex-wrap gap-3 mt-8 text-[13px] text-muted"
        style={{ borderTop: '1px solid rgba(246,244,238,0.07)', paddingTop: '28px' }}
      >
        <span>© {BRAND.year} {BRAND.name} · stupidesigner.com</span>
        <span>{BRAND.handle} · {BRAND.location}</span>
      </div>
    </div>
  </footer>
)

export default Footer
