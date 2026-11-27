import { useState } from 'react'
import {
  Users,
  ArrowDown,
  X,
  Database,
  Code2,
  FileText,
  Bookmark,
} from 'lucide-react'
import Header from './components/Header'
import UserList from './components/UserList'
import Footer from './components/Footer'

function App() {
  const [totalContacts, setTotalContacts] = useState(0)
  const [isAboutOpen, setIsAboutOpen] = useState(false)

  const scrollToContacts = () => {
    const el = document.getElementById('contacts')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="kindfolio-stationery-wrapper">
      {/* Navigation Masthead */}
      <Header
        totalContacts={totalContacts}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      <main>
        {/* Frontispiece / Hero Section */}
        <section id="home" className="frontispiece-section">
          <div className="frontispiece-bounds">
            {/* Left Page: Typographic Editorial Opening */}
            <div className="frontispiece-left-page">
              <div className="edition-header-band">
                <span className="edition-rule-lead" />
                <span className="edition-label">YOUR PERSONAL ADDRESS BOOK</span>
                <span className="edition-rule-trail" />
              </div>

              <h1 className="frontispiece-headline">
                Good connections deserve a beautiful place.
              </h1>

              <p className="frontispiece-prose">
                Keep the people who matter close. Discover, organize, and
                explore your personal contact collection.
              </p>

              {/* Stationer's Actions */}
              <div className="frontispiece-actions">
                <button
                  type="button"
                  className="btn btn-terracotta frontispiece-cta"
                  onClick={scrollToContacts}
                >
                  <Bookmark size={15} />
                  <span>Explore your contacts</span>
                  <ArrowDown size={14} className="cta-down-arrow" />
                </button>

                <button
                  type="button"
                  className="btn btn-ruled-outline"
                  onClick={() => setIsAboutOpen(true)}
                >
                  <FileText size={14} />
                  <span>Ex-Libris Story</span>
                </button>
              </div>

              {/* Ledger Summary Index Block */}
              <div className="stationer-provenance-box">
                <div className="provenance-col">
                  <span className="provenance-metric-label">
                    <Users size={13} className="inline-icon" />
                    PRESERVED ENTRIES
                  </span>
                  <strong className="provenance-metric-value">
                    {totalContacts > 0 ? totalContacts : '10'} Contacts
                  </strong>
                  <span className="provenance-metric-footnote">
                    Indexed in digital parchment
                  </span>
                </div>

                <div className="provenance-vertical-rule" />

                <div className="provenance-col">
                  <span className="provenance-metric-label">SYNCHRONIZATION</span>
                  <strong className="provenance-metric-value status-connected">
                    Live JSONPlaceholder
                  </strong>
                  <span className="provenance-metric-footnote">
                    TP N&deg;7 API Protocol &bull; Ready
                  </span>
                </div>
              </div>
            </div>

            {/* Right Page: Authentic Engraved Bookplate Art */}
            <div className="frontispiece-right-page">
              <div className="ex-libris-bookplate">
                {/* Bookplate Corner Brackets */}
                <span className="bookplate-corner top-left">&#10018;</span>
                <span className="bookplate-corner top-right">&#10018;</span>
                <span className="bookplate-corner bottom-left">&#10018;</span>
                <span className="bookplate-corner bottom-right">&#10018;</span>

                <div className="bookplate-inner-frame">
                  <div className="bookplate-header-stamp">
                    <span className="plate-ex-libris">EX LIBRIS</span>
                    <span className="plate-title">KINDFOLIO</span>
                    <span className="plate-motto">A LITTLE HOME FOR YOUR PEOPLE</span>
                  </div>

                  {/* Handcrafted Botanical & Stationery Engraving (SVG) */}
                  <svg
                    className="bookplate-engraving-svg"
                    viewBox="0 0 380 340"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Engraved bookplate with olive branches and ceramic vessel"
                  >
                    {/* Double Architectural Arch */}
                    <path
                      d="M 50 320 L 50 160 A 140 140 0 0 1 330 160 L 330 320"
                      stroke="#6b705c"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 62 320 L 62 165 A 128 128 0 0 1 318 165 L 318 320"
                      stroke="#b7b7a4"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />

                    {/* Terracotta Sun Halo */}
                    <circle
                      cx="190"
                      cy="150"
                      r="70"
                      fill="#ddbea9"
                      fillOpacity="0.35"
                    />
                    <circle
                      cx="190"
                      cy="150"
                      r="40"
                      fill="#cb997e"
                      fillOpacity="0.2"
                    />

                    {/* Left Olive Branch */}
                    <path
                      d="M 190 250 C 170 190 120 140 90 95"
                      stroke="#6b705c"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 90 95 C 75 88 70 70 82 66 C 94 70 98 88 90 95 Z"
                      fill="#a5a58d"
                    />
                    <path
                      d="M 110 115 C 90 112 85 98 100 92 C 112 96 114 108 110 115 Z"
                      fill="#6b705c"
                    />
                    <path
                      d="M 132 140 C 114 132 110 118 126 114 C 136 118 138 132 132 140 Z"
                      fill="#a5a58d"
                    />
                    <path
                      d="M 152 170 C 132 170 124 156 140 148 C 152 152 154 164 152 170 Z"
                      fill="#6b705c"
                    />
                    <path
                      d="M 170 205 C 150 205 144 192 160 186 C 170 190 172 200 170 205 Z"
                      fill="#a5a58d"
                    />

                    {/* Center Tall Branch */}
                    <path
                      d="M 190 240 C 195 170 192 110 190 45"
                      stroke="#6b705c"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 190 45 C 180 30 190 20 198 25 C 206 32 200 42 190 45 Z"
                      fill="#6b705c"
                    />
                    <path
                      d="M 192 70 C 210 65 214 52 200 48 C 190 54 188 64 192 70 Z"
                      fill="#a5a58d"
                    />
                    <path
                      d="M 188 95 C 170 90 166 76 180 72 C 190 78 192 88 188 95 Z"
                      fill="#6b705c"
                    />
                    <path
                      d="M 192 125 C 212 120 216 108 202 104 C 192 110 190 120 192 125 Z"
                      fill="#a5a58d"
                    />
                    <path
                      d="M 188 155 C 168 156 164 144 178 138 C 188 144 190 152 188 155 Z"
                      fill="#6b705c"
                    />

                    {/* Right Olive Branch */}
                    <path
                      d="M 190 250 C 210 188 260 138 290 90"
                      stroke="#6b705c"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 290 90 C 304 82 308 64 296 60 C 284 64 280 82 290 90 Z"
                      fill="#a5a58d"
                    />
                    <path
                      d="M 272 110 C 290 106 295 94 280 88 C 268 92 266 104 272 110 Z"
                      fill="#6b705c"
                    />
                    <path
                      d="M 250 135 C 268 128 272 114 256 110 C 246 114 244 128 250 135 Z"
                      fill="#a5a58d"
                    />
                    <path
                      d="M 230 168 C 250 168 258 154 242 146 C 230 150 228 162 230 168 Z"
                      fill="#6b705c"
                    />
                    <path
                      d="M 210 200 C 230 200 236 186 220 180 C 210 184 208 195 210 200 Z"
                      fill="#a5a58d"
                    />

                    {/* Terracotta Vessel */}
                    <path
                      d="M 172 240 L 208 240 L 204 255 L 176 255 Z"
                      fill="#cb997e"
                    />
                    <ellipse cx="190" cy="240" rx="18" ry="4" fill="#ddbea9" />
                    <path
                      d="M 176 255 C 146 270 142 305 158 325 L 222 325 C 238 305 234 270 204 255 Z"
                      fill="#cb997e"
                    />
                    <path
                      d="M 190 255 C 224 270 228 305 218 325 L 222 325 C 238 305 234 270 204 255 Z"
                      fill="#b8856b"
                    />
                    <circle cx="190" cy="285" r="10" fill="#ddbea9" />
                    <circle cx="190" cy="285" r="5" fill="#ffe8d6" />

                    {/* Ground Pedestal */}
                    <line
                      x1="100"
                      y1="325"
                      x2="280"
                      y2="325"
                      stroke="#6b705c"
                      strokeWidth="2"
                    />
                  </svg>

                  <div className="bookplate-footer-line">
                    <span>REGISTRY N&deg; 2026</span>
                    <span>&bull;</span>
                    <span>ALL RIGHTS RETAINED</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Register Collection (UserList) */}
        <UserList onTotalChange={(count) => setTotalContacts(count)} />
      </main>

      {/* Footer Colophon */}
      <Footer />

      {/* About Kindfolio Archival Modal */}
      {isAboutOpen && (
        <div
          className="modal-stationery-scrim"
          onClick={() => setIsAboutOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-folio-title"
        >
          <div
            className="modal-stationery-leaf"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="leaf-header-rule">
              <div className="leaf-heading-stack">
                <span className="leaf-folio-label">FOLIO ESSAY &bull; PROVENANCE</span>
                <h3 id="about-folio-title" className="leaf-main-title">
                  About KINDFOLIO.
                </h3>
              </div>
              <button
                type="button"
                className="leaf-close-trigger"
                onClick={() => setIsAboutOpen(false)}
                aria-label="Close folio sheet"
              >
                <X size={18} strokeWidth={2.2} />
              </button>
            </div>

            <div className="leaf-body-spread">
              <p className="leaf-lead-paragraph">
                <strong>KINDFOLIO.</strong> was conceived in opposition to the frictionless,
                disposable nature of modern customer-relationship software. It is a digital address book
                modeled after the enduring beauty of stationers&rsquo; ledgers and Smyth-sewn linen address books.
              </p>

              <div className="leaf-curation-grid">
                <div className="curation-block">
                  <div className="curation-icon-mark">
                    <Database size={16} />
                  </div>
                  <h4>API Consumption &bull; TP N&deg;7</h4>
                  <p>
                    Built to satisfy the University TP N&deg;7 syllabus. Consumes the live
                    JSONPlaceholder Users API using <code>axios.get()</code>, bound dynamically through
                    React&rsquo;s <code>useState()</code> and <code>useEffect()</code>.
                  </p>
                </div>

                <div className="curation-block">
                  <div className="curation-icon-mark">
                    <Code2 size={16} />
                  </div>
                  <h4>Anti-AI Visual Restraint</h4>
                  <p>
                    Engineered without Tailwind or off-the-shelf UI kits. Styled with bespoke CSS tokens,
                    hairline ink rules, authentic bookplate engraving, and intentional typographic hierarchy.
                  </p>
                </div>
              </div>

              <div className="leaf-provenance-chips">
                <span className="chip-item">Palette: 6 Organic Earth Tones</span>
                <span className="chip-item">Type: Playfair &bull; DM Sans &bull; Cormorant</span>
                <span className="chip-item">Protocol: JSONPlaceholder v1.0</span>
              </div>
            </div>

            <div className="leaf-footer-band">
              <button
                type="button"
                className="btn btn-terracotta"
                onClick={() => setIsAboutOpen(false)}
              >
                Return to the Register
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
