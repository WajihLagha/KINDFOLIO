import { useState, useEffect, useCallback, useMemo } from 'react'
import axios from 'axios'
import {
  RefreshCw,
  AlertCircle,
  FileQuestion,
  LayoutGrid,
  Table as TableIcon,
} from 'lucide-react'
import UserCard from './UserCard'
import SearchBar from './SearchBar'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

function UserList({ onTotalChange }) {
  // TP Requirements: declare users initialized with an empty array
  const [users, setUsers] = useState([])
  // TP Requirements: declare loading state
  const [loading, setLoading] = useState(true)
  // TP Requirements: declare error state
  const [error, setError] = useState(null)

  // Search & Alphabetical Filter States
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('ALL')
  // View mode: 'cards' or 'ledger'
  const [viewMode, setViewMode] = useState('cards')

  // TP Requirements: reusable fetchUsers function so the user can retry
  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // TP Requirements: Use Axios to retrieve the users
      const response = await axios.get(API_URL)
      // TP Requirements: Store the API response using response.data
      setUsers(response.data)
      if (onTotalChange && typeof onTotalChange === 'function') {
        onTotalChange(response.data.length)
      }
    } catch (err) {
      console.error('Erreur lors de la récupération des contacts :', err)
      setError(
        'Impossible de récupérer les contacts depuis le registre distant. Veuillez vérifier votre connexion au réseau et renouveler la requête.'
      )
    } finally {
      setLoading(false)
    }
  }, [onTotalChange])

  // TP Requirements: Use useEffect() to make the GET request when the component first renders
  useEffect(() => {
    let ignore = false

    axios
      .get(API_URL)
      .then((response) => {
        if (!ignore) {
          setUsers(response.data)
          if (onTotalChange && typeof onTotalChange === 'function') {
            onTotalChange(response.data.length)
          }
          setLoading(false)
        }
      })
      .catch((err) => {
        if (!ignore) {
          console.error('Erreur lors de la récupération des contacts :', err)
          setError(
            'Impossible de récupérer les contacts depuis le registre distant. Veuillez vérifier votre connexion au réseau et renouveler la requête.'
          )
          setLoading(false)
        }
      })

    return () => {
      ignore = true
    }
  }, [onTotalChange])

  // Compute available initial letters from user names
  const availableLetters = useMemo(() => {
    const letters = new Set()
    users.forEach((u) => {
      const cleanName = (u?.name || '').replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.|Prof\.)\s+/i, '').trim()
      if (cleanName.length > 0) {
        letters.add(cleanName[0].toUpperCase())
      }
    })
    return Array.from(letters).sort()
  }, [users])

  // Filter users by search term and alphabetical thumb tab
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const userName = (user?.name || '').toLowerCase()
      const cleanInitial = (user?.name || '')
        .replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.|Prof\.)\s+/i, '')
        .trim()[0]
        ?.toUpperCase()

      const matchesSearch = userName.includes(searchTerm.trim().toLowerCase())
      const matchesLetter =
        selectedLetter === 'ALL' || cleanInitial === selectedLetter

      return matchesSearch && matchesLetter
    })
  }, [users, searchTerm, selectedLetter])

  const handleClearSearch = () => {
    setSearchTerm('')
    setSelectedLetter('ALL')
  }

  return (
    <section id="contacts" className="register-section">
      <div className="register-bounds">
        {/* Editorial Section Header */}
        <div className="register-header-spread">
          <div className="spread-title-column">
            <div className="section-preface">
              <span className="preface-folio">FOLIO ARCHIVE &bull; SEC. 02</span>
              <span className="preface-rule" />
            </div>
            <h2 className="register-main-heading">People &amp; Connections</h2>
            <p className="register-support-text">
              Everyone has a story. Here are the people in your circle.
            </p>
          </div>

          {/* Registry Metadata Block */}
          <div className="register-provenance-column">
            <div className="provenance-seal-card">
              <span className="sync-status-indicator">
                <span className="sync-dot" />
                <span>Synchronized with JSONPlaceholder</span>
              </span>
              <div className="provenance-count-row">
                <span className="count-legend">REGISTER TOTAL:</span>
                <span className="count-figure">{users.length} SOULS</span>
              </div>
            </div>

            {/* View Mode Switcher (Cards vs Ledger Table) */}
            {!loading && !error && users.length > 0 && (
              <div className="view-mode-switch" role="group" aria-label="Display mode">
                <button
                  type="button"
                  className={`view-switch-btn ${viewMode === 'cards' ? 'active' : ''}`}
                  onClick={() => setViewMode('cards')}
                  title="Catalog Index Cards View"
                >
                  <LayoutGrid size={14} />
                  <span>Index Cards</span>
                </button>
                <button
                  type="button"
                  className={`view-switch-btn ${viewMode === 'ledger' ? 'active' : ''}`}
                  onClick={() => setViewMode('ledger')}
                  title="Ruled Ledger Register Table"
                >
                  <TableIcon size={14} />
                  <span>Ledger Sheet</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Search & Alphabetical Thumb Tabs */}
        {!error && (
          <div className="register-controls-station">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              totalMatches={filteredUsers.length}
              totalContacts={users.length}
              onClear={handleClearSearch}
            />

            {/* Vintage Address Book Thumb Index Tabs (A–Z) */}
            <nav className="alphabet-thumb-index" aria-label="Alphabetical index tabs">
              <span className="thumb-index-label">INDEX TAB:</span>
              <button
                type="button"
                className={`thumb-tab-btn ${selectedLetter === 'ALL' ? 'selected' : ''}`}
                onClick={() => setSelectedLetter('ALL')}
              >
                ALL
              </button>
              {availableLetters.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  className={`thumb-tab-btn ${selectedLetter === letter ? 'selected' : ''}`}
                  onClick={() => setSelectedLetter(letter)}
                >
                  {letter}
                </button>
              ))}
            </nav>
          </div>
        )}

        {/* Loading State: Exact text required by TP N°7 */}
        {loading && (
          <div className="archival-loading-stage" role="status" aria-live="polite">
            <div className="ink-quill-loader">
              <RefreshCw size={26} className="spin-quill" />
            </div>
            <p className="loading-message-official">Chargement des contacts…</p>
            <p className="loading-annotation">
              Accessing remote stationer ledger via JSONPlaceholder Users API...
            </p>

            {/* Ruled Ledger Placeholder Skeletons */}
            <div className="archival-skeleton-ledger" aria-hidden="true">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="skeleton-ledger-row">
                  <div className="skel-stamp" />
                  <div className="skel-col-wide">
                    <div className="skel-line skel-w-60" />
                    <div className="skel-line skel-w-30" />
                  </div>
                  <div className="skel-col-mid">
                    <div className="skel-line skel-w-80" />
                  </div>
                  <div className="skel-col-end">
                    <div className="skel-line skel-w-50" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error Handling State */}
        {!loading && error && (
          <div className="error-telegram-card" role="alert">
            <div className="telegram-seal">
              <AlertCircle size={28} />
            </div>
            <div className="telegram-content">
              <span className="telegram-eyebrow">REGISTRY NOTICE &bull; TRANSMISSION FAILED</span>
              <h3 className="telegram-title">Erreur de liaison réseau</h3>
              <p className="telegram-body">{error}</p>
              <div className="telegram-action-row">
                <button
                  type="button"
                  className="btn btn-terracotta"
                  onClick={fetchUsers}
                >
                  <RefreshCw size={15} />
                  <span>R&eacute;essayer la synchronisation</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty State: When query or letter returns 0 results */}
        {!loading && !error && users.length > 0 && filteredUsers.length === 0 && (
          <div className="empty-register-folio">
            <div className="empty-folio-emblem">
              <FileQuestion size={36} strokeWidth={1.5} />
            </div>
            <h3 className="empty-folio-heading">Aucun enregistrement trouv&eacute;</h3>
            <p className="empty-folio-details">
              Aucune entr&eacute;e ne correspond &agrave; votre crit&egrave;re
              {searchTerm && <> &ldquo;<strong>{searchTerm}</strong>&rdquo;</>}
              {selectedLetter !== 'ALL' && <> sous l&rsquo;onglet <strong>[{selectedLetter}]</strong></>}.
            </p>
            <button
              type="button"
              className="btn btn-ruled-outline"
              onClick={handleClearSearch}
            >
              R&eacute;initialiser les filtres du registre
            </button>
          </div>
        )}

        {/* Contacts Grid / Table: TP Requirements map() & props */}
        {!loading && !error && filteredUsers.length > 0 && (
          <>
            {viewMode === 'cards' ? (
              <div className="catalog-cards-grid">
                {filteredUsers.map((user, index) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    index={index}
                    viewMode="cards"
                  />
                ))}
              </div>
            ) : (
              <div className="ledger-table-wrapper">
                <table className="ledger-master-table">
                  <thead>
                    <tr>
                      <th scope="col" className="th-folio">FOLIO</th>
                      <th scope="col" className="th-person">INDIVIDUAL</th>
                      <th scope="col" className="th-affiliation">AFFILIATION</th>
                      <th scope="col" className="th-contact">EMAIL DISPATCH</th>
                      <th scope="col" className="th-phone">TELEPHONE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user, index) => (
                      <UserCard
                        key={user.id}
                        user={user}
                        index={index}
                        viewMode="ledger"
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default UserList
