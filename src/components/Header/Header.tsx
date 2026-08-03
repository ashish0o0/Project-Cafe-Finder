import type { ReactNode } from 'react'

type HeaderProps = {
  children?: ReactNode
}

export function Header({ children }: HeaderProps) {
  return (
    <header
      style={{
        minHeight: '64px',
        backgroundColor: 'var(--color-ink)',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        padding: '0.75rem 1.5rem',
        flexShrink: 0,
        gap: '1.5rem',
        borderBottom: '1px solid rgba(225, 228, 220, 0.15)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: '0 0 auto' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '9999px',
            backgroundColor: 'var(--color-crema)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.25rem',
            color: '#FFFFFF',
            boxShadow: '0 2px 6px rgba(173, 128, 39, 0.3)',
          }}
        >
          ☕
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: '1.35rem',
            fontWeight: 700,
            fontFamily: 'var(--font-heading)',
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
          }}
        >
          Café Finder
        </h1>
      </div>

      {children && (
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          {children}
        </div>
      )}
    </header>
  )
}
