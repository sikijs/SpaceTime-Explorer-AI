import type { ReactNode } from 'react'

// Evidence and Imagination 1 to 7 and Cosmic Horizons, opening hooks (2026-12-20, owner-approved restyle): the chapters' existing opening paragraphs (their wording is
// unchanged) are shown in the boxed callout used by the other groups: an amber left border, a title and a source line. The title and the source line
// are new wording; each source line names only what the chapter's specification records as read, and says so where a figure is our own calculation.
export function EvidenceHookBox({ testId, title, source, children }: { testId: string; title: string; source: string; children: ReactNode }) {
  return (
    <div
      data-testid={testId}
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>{title}</p>
      {children}
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Where these facts come from: {source} As of December 2026.</p>
    </div>
  )
}
