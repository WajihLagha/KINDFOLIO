import { BookOpen, ArrowUp } from 'lucide-react'

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="register-colophon">
      <div className="colophon-bounds">
        {/* Main Colophon Spread */}
        <div className="colophon-spread">
          <div className="colophon-identity">
            <div className="colophon-mark-row">
              <span className="colophon-book-icon" aria-hidden="true">
                <BookOpen size={16} strokeWidth={2} />
              </span>
              <span className="colophon-brand-title">KINDFOLIO.</span>
              <span className="colophon-edition">VOL. VII &bull; REGISTER ARCHIVE</span>
            </div>
            <p className="colophon-motto">A LITTLE HOME FOR YOUR PEOPLE.</p>
            <p className="colophon-dedication">
              Designed as a modern heir to hand-bound Smyth-sewn ledgers and library catalog index registers.
            </p>
          </div>

          <div className="colophon-provenance-ledger">
            <h4 className="colophon-heading">TECHNICAL PROVENANCE</h4>
            <ul className="provenance-spec-list">
              <li>
                <span className="spec-label">ASSIGNMENT:</span>
                <span className="spec-val">TP N&deg;7 &ndash; API Consumption</span>
              </li>
              <li>
                <span className="spec-label">REGISTRY ENDPOINT:</span>
                <span className="spec-val">JSONPlaceholder Users API</span>
              </li>
              <li>
                <span className="spec-label">PRINT COMPOSITION:</span>
                <span className="spec-val">React 19 &bull; Axios &bull; Pure CSS</span>
              </li>
              <li>
                <span className="spec-label">TYPE SURFACES:</span>
                <span className="spec-val">Playfair Display, DM Sans &amp; Cormorant</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Typographic Colophon Rule */}
        <div className="colophon-typographic-rule" aria-hidden="true">
          <span className="rule-flourish-left" />
          <span className="fleuron-symbol">&#10086;</span>
          <span className="rule-flourish-right" />
        </div>

        {/* Bottom Colophon Row */}
        <div className="colophon-baseline-row">
          <p className="colophon-imprint-text">
            &copy; {new Date().getFullYear()} KINDFOLIO. All rights reserved. Crafted with care and deliberate aesthetic restraint.
          </p>

          <button
            type="button"
            className="colophon-top-trigger"
            onClick={scrollToTop}
            title="Return to the Frontispiece"
          >
            <span>RETURN TO TOP</span>
            <ArrowUp size={13} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
