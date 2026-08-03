import { memo, useRef, useState } from 'react'
import { useCafeDiscoveryStore, type SortOption } from '../state/cafeDiscoveryStore'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
  onSearch?: () => void
  placeholder?: string
}

export const SearchBar = memo(function SearchBar({
  value,
  onChange,
  onSearch,
  placeholder = 'Search cafés by name or street...',
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isFocused, setIsFocused] = useState(false)
  const { sortBy, setSortBy } = useCafeDiscoveryStore()

  const handleSearchClick = () => {
    if (onSearch) {
      onSearch()
    } else {
      inputRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onSearch) {
      onSearch()
    }
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', maxWidth: '620px' }}>
      {/* Search Input Box */}
      <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            width: '100%',
            height: '42px',
            padding: '0 2.75rem 0 1rem',
            borderRadius: '8px',
            border: `1.5px solid ${isFocused ? 'var(--color-crema)' : 'var(--color-border)'}`,
            backgroundColor: '#FFFFFF',
            color: 'var(--color-ink)',
            fontSize: '0.875rem',
            fontFamily: 'var(--font-body)',
            outline: 'none',
            transition: 'border-color 150ms ease',
            boxShadow: isFocused ? '0 0 0 3px rgba(173, 128, 39, 0.15)' : 'none',
          }}
        />
        <button
          onClick={handleSearchClick}
          type="button"
          style={{
            position: 'absolute',
            right: '0.375rem',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '0.375rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
            color: isFocused || value ? 'var(--color-crema)' : 'var(--color-muted)',
            transition: 'color 150ms ease',
          }}
          title="Search"
        >
          🔍
        </button>
      </div>

      {/* Sort Selector Dropdown */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', flexShrink: 0 }}>
        <label
          htmlFor="sort-select"
          style={{
            fontSize: '0.75rem',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.75)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          Sort:
        </label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          style={{
            height: '42px',
            padding: '0 0.875rem',
            borderRadius: '8px',
            border: '1.5px solid rgba(225, 228, 220, 0.3)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            color: '#FFFFFF',
            fontSize: '0.875rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          <option value="distance" style={{ color: '#221A15' }}>📏 Nearest First</option>
          <option value="rating" style={{ color: '#221A15' }}>⭐ Highest Rated</option>
          <option value="name" style={{ color: '#221A15' }}>🔤 Name (A-Z)</option>
        </select>
      </div>
    </div>
  )
})
