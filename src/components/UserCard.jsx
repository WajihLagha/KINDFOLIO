import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Building2,
  Check,
  Copy,
} from 'lucide-react'

// Authentic ink stamp tones strictly from the Kindfolio palette
const INK_PALETTE = [
  { bg: '#cb997e', text: '#ffffff', border: '#b8856b' }, // Terracotta stamp
  { bg: '#6b705c', text: '#ffffff', border: '#4d5142' }, // Deep olive stamp
  { bg: '#a5a58d', text: '#ffffff', border: '#8e8e76' }, // Sage green stamp
  { bg: '#ddbea9', text: '#6b705c', border: '#cb997e' }, // Dusty peach stamp
  { bg: '#b7b7a4', text: '#4d5142', border: '#9e9e8b' }, // Warm gray stamp
]

function getInitials(name) {
  if (!name) return '?'
  const cleaned = name.replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.|Prof\.)\s+/i, '')
  const parts = cleaned.trim().split(/\s+/)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
  return parts[0].slice(0, 2).toUpperCase()
}

function UserCard({ user, index = 0, viewMode = 'cards' }) {
  const [copiedField, setCopiedField] = useState(null)

  if (!user) return null

  const {
    id,
    name = 'Unnamed Contact',
    email = 'No email registered',
    phone = 'No telephone registered',
    address = {},
    company = {},
  } = user

  const city = address?.city || 'Unspecified City'
  const companyName = company?.name || 'Independent Atelier'
  const initials = getInitials(name)

  const paletteIndex = (id ? id - 1 : index) % INK_PALETTE.length
  const ink = INK_PALETTE[paletteIndex]

  const handleCopy = (text, fieldName) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedField(fieldName)
      setTimeout(() => setCopiedField(null), 1800)
    })
  }

  // --- LEDGER VIEW MODE ---
  if (viewMode === 'ledger') {
    return (
      <tr className="ledger-table-row" tabIndex={0}>
        <td className="ledger-cell-folio">
          <span className="folio-mono-num">#{String(id).padStart(2, '0')}</span>
        </td>
        <td className="ledger-cell-person">
          <div className="ledger-person-cell">
            <span
              className="ledger-inline-stamp"
              style={{ backgroundColor: ink.bg, color: ink.text }}
              aria-hidden="true"
            >
              {initials}
            </span>
            <div className="ledger-name-group">
              <strong className="ledger-name-text">{name}</strong>
              <span className="ledger-city-sub">{city}</span>
            </div>
          </div>
        </td>
        <td className="ledger-cell-company">
          <div className="ledger-company-block">
            <Building2 size={13} className="inline-icon" />
            <span>{companyName}</span>
          </div>
        </td>
        <td className="ledger-cell-email">
          <div className="ledger-action-row">
            <a href={`mailto:${email}`} className="ledger-link" title={`Email ${email}`}>
              {email}
            </a>
            <button
              type="button"
              className="stamp-copy-action"
              onClick={() => handleCopy(email, 'email')}
              title="Copy email to clipboard"
            >
              {copiedField === 'email' ? <Check size={11} /> : <Copy size={11} />}
            </button>
          </div>
        </td>
        <td className="ledger-cell-phone">
          <div className="ledger-action-row">
            <a
              href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              className="ledger-link phone-mono"
              title={`Call ${phone}`}
            >
              {phone}
            </a>
            <button
              type="button"
              className="stamp-copy-action"
              onClick={() => handleCopy(phone, 'phone')}
              title="Copy phone to clipboard"
            >
              {copiedField === 'phone' ? <Check size={11} /> : <Copy size={11} />}
            </button>
          </div>
        </td>
      </tr>
    )
  }

  // --- INDEX CARD VIEW MODE (Default) ---
  return (
    <article
      className="catalog-index-card"
      aria-label={`Personal record for ${name}`}
      tabIndex={0}
    >
      {/* Index Card Header: Folio Number & City Registry */}
      <div className="card-marginal-header">
        <span className="folio-serial-num">
          FOLIO N&deg; {String(id).padStart(2, '0')}
        </span>
        <span className="card-registry-city">
          <MapPin size={11} className="inline-city-icon" />
          {city.toUpperCase()}
        </span>
      </div>

      {/* Main Identity: Monogram Seal & Name */}
      <div className="card-identity-block">
        <div
          className="monogram-ink-seal"
          style={{
            backgroundColor: ink.bg,
            color: ink.text,
            borderColor: ink.border,
          }}
          aria-hidden="true"
        >
          {initials}
        </div>

        <div className="identity-text-stack">
          <h3 className="contact-full-name" title={name}>
            {name}
          </h3>
          <div className="affiliation-line" title={`Organization: ${companyName}`}>
            <span className="affiliation-prefix">AFFILIATION:</span>
            <span className="affiliation-name">{companyName}</span>
          </div>
        </div>
      </div>

      {/* Ruled Notebook Baseline */}
      <div className="ruled-index-divider" />

      {/* Ruled Directory Entry Lines */}
      <div className="entry-ruled-fields">
        {/* Email Field */}
        <div className="entry-row">
          <span className="entry-field-tag">
            <Mail size={12} className="field-icon" />
            <span>EMAIL</span>
          </span>
          <div className="entry-action-group">
            <a
              href={`mailto:${email}`}
              className="entry-value-link"
              title={`Compose email to ${email}`}
            >
              {email}
            </a>
            <button
              type="button"
              className="entry-copy-trigger"
              onClick={() => handleCopy(email, 'email')}
              title="Copy email address"
              aria-label="Copy email"
            >
              {copiedField === 'email' ? (
                <span className="copied-stamp">COPIED</span>
              ) : (
                <Copy size={12} />
              )}
            </button>
          </div>
        </div>

        {/* Phone Field */}
        <div className="entry-row">
          <span className="entry-field-tag">
            <Phone size={12} className="field-icon" />
            <span>PHONE</span>
          </span>
          <div className="entry-action-group">
            <a
              href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              className="entry-value-link phone-num"
              title={`Call telephone ${phone}`}
            >
              {phone}
            </a>
            <button
              type="button"
              className="entry-copy-trigger"
              onClick={() => handleCopy(phone, 'phone')}
              title="Copy phone number"
              aria-label="Copy phone"
            >
              {copiedField === 'phone' ? (
                <span className="copied-stamp">COPIED</span>
              ) : (
                <Copy size={12} />
              )}
            </button>
          </div>
        </div>

        {/* Location & Organization Summary */}
        <div className="entry-row">
          <span className="entry-field-tag">
            <Building2 size={12} className="field-icon" />
            <span>SEAT</span>
          </span>
          <span className="entry-value-plain">
            {companyName} &bull; {city}
          </span>
        </div>
      </div>

      {/* Card Base Footnote */}
      <div className="card-base-footnote">
        <span className="provenance-seal">&sect; RECORDED BY KINDFOLIO</span>
        <span className="archive-status-mark">&#10003; VERIFIED ARCHIVE</span>
      </div>
    </article>
  )
}

export default UserCard
