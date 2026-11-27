import { useState } from 'react'
import { BookOpen, Menu, X, Bookmark } from 'lucide-react'

function Header({ totalContacts = 0, onOpenAbout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (id) => {
    setMobileMenuOpen(false)
    if (id === 'about') {
      if (onOpenAbout) onOpenAbout()
      return
    }
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="archival-masthead">
      <div className="masthead-container">
        {/* Left: Brand Identity & Ex-Libris Seal */}
        <a
          href="#home"
          className="masthead-brand"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('home')
          }}
        >
          <div className="ex-libris-seal" aria-hidden="true">
            <BookOpen size={16} strokeWidth={2} />
          </div>
          <div className="brand-copy">
            <div className="brand-row">
              <span className="brand-name">KINDFOLIO.</span>
              <span className="brand-classification">VOL. VII</span>
            </div>
            <span className="brand-motto">A LITTLE HOME FOR YOUR PEOPLE</span>
          </div>
        </a>

        {/* Center: Editorial Navigation Links */}
        <nav className="editorial-nav" aria-label="Register navigation">
          <ul className="nav-items">
            <li>
              <a
                href="#home"
                className="nav-anchor"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('home')
                }}
              >
                Frontispiece
              </a>
            </li>
            <li>
              <a
                href="#contacts"
                className="nav-anchor"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('contacts')
                }}
              >
                The Register
              </a>
            </li>
            <li>
              <button
                type="button"
                className="nav-anchor nav-anchor-btn"
                onClick={() => handleNavClick('about')}
              >
                About Kindfolio
              </button>
            </li>
          </ul>
        </nav>

        {/* Right: Archival Index Folio Tag */}
        <div className="masthead-meta">
          <a
            href="#contacts"
            className="ledger-folio-tag"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('contacts')
            }}
            title="Jump to registry entries"
          >
            <Bookmark size={13} className="folio-ribbon-icon" />
            <span className="folio-count-label">ENTRIES RECORDED</span>
            <span className="folio-counter">{String(totalContacts).padStart(2, '0')}</span>
          </a>

          {/* Mobile menu trigger */}
          <button
            type="button"
            className="mobile-nav-toggle"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="masthead-mobile-drawer">
          <ul className="mobile-menu-items">
            <li>
              <button
                type="button"
                className="mobile-nav-btn"
                onClick={() => handleNavClick('home')}
              >
                Frontispiece (Home)
              </button>
            </li>
            <li>
              <button
                type="button"
                className="mobile-nav-btn"
                onClick={() => handleNavClick('contacts')}
              >
                The Register ({totalContacts} entries)
              </button>
            </li>
            <li>
              <button
                type="button"
                className="mobile-nav-btn"
                onClick={() => handleNavClick('about')}
              >
                About Kindfolio
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Header
