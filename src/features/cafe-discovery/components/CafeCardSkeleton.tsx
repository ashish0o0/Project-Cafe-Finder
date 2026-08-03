import { memo } from 'react'

type CafeCardSkeletonProps = {
  viewMode?: 'list' | 'sidebar'
}

export const CafeCardSkeleton = memo(function CafeCardSkeleton({ viewMode = 'sidebar' }: CafeCardSkeletonProps) {
  const isListView = viewMode === 'list'

  if (isListView) {
    return (
      <div
        style={{
          display: 'flex',
          gap: '1.5rem',
          padding: '1.25rem',
          backgroundColor: '#FFFFFF',
          borderRadius: '10px',
          border: '1px solid #E1E4DC',
          marginBottom: '1.25rem',
        }}
      >
        <div className="skeleton" style={{ width: '220px', height: '160px', borderRadius: '8px', flexShrink: 0 }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="skeleton" style={{ width: '60%', height: '24px' }} />
            <div className="skeleton" style={{ width: '70px', height: '24px', borderRadius: '9999px' }} />
          </div>
          <div className="skeleton" style={{ width: '40%', height: '18px' }} />
          <div className="skeleton" style={{ width: '80%', height: '16px' }} />
          <div className="skeleton" style={{ width: '30%', height: '16px', marginTop: 'auto' }} />
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        padding: '1rem',
        marginBottom: '0.75rem',
        backgroundColor: '#FFFFFF',
        borderRadius: '10px',
        border: '1px solid #E1E4DC',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.6rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div className="skeleton" style={{ width: '55%', height: '20px' }} />
        <div className="skeleton" style={{ width: '60px', height: '20px', borderRadius: '9999px' }} />
      </div>
      <div className="skeleton" style={{ width: '40%', height: '16px' }} />
      <div className="skeleton" style={{ width: '75%', height: '14px' }} />
      <div className="skeleton" style={{ width: '100%', height: '36px', borderRadius: '8px', marginTop: '0.25rem' }} />
    </div>
  )
})
