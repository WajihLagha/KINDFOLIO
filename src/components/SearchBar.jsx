import { Search, X } from 'lucide-react'

function SearchBar({
  searchTerm = '',
  onSearchChange,
  totalMatches = 0,
  totalContacts = 0,
  onClear,
}) {
  return (
    <div className="ledger-search-strip">
      <div className="search-field-bracket">
        <label htmlFor="register-search" className="search-field-label">
          <Search size={15} strokeWidth={2.2} className="search-icon" />
          <span>INDEX QUERY:</span>
        </label>

        <input
          id="register-search"
          type="text"
          className="search-field-input"
          placeholder="Filter by name (e.g. Leanne, Ervin, Clementine)..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          autoComplete="off"
          spellCheck="false"
        />

        {searchTerm && (
          <button
            type="button"
            className="search-reset-trigger"
            onClick={onClear}
            title="Clear index search"
            aria-label="Clear search query"
          >
            <span className="reset-label">CLEAR</span>
            <X size={14} strokeWidth={2.2} />
          </button>
        )}
      </div>

      <div className="search-tally-marginalia">
        {searchTerm ? (
          <span className="tally-text active">
            FILLED: <strong>{totalMatches}</strong> OF {totalContacts} FOR &ldquo;
            <span className="query-token">{searchTerm}</span>&rdquo;
          </span>
        ) : (
          <span className="tally-text neutral">
            ARCHIVE CAPACITY: <strong>{totalContacts}</strong> VERIFIED ENTRIES
          </span>
        )}
      </div>
    </div>
  )
}

export default SearchBar
