import type { ReactNode } from 'react'
import { MAP_ROWS } from '../physics/telescopeMap'
import { chapterOf, sourceOf, techniqueById, TELESCOPE_IDS, type SourceKey } from '../physics/techniqueToolbox'

// Shared pieces of the Toolbox chapter's cards (Chapter 10): the paragraph style, "Used by", "Want to know more?", the card frame and the bold lead-in label.

export const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
export const heading = { margin: '1.5rem 0 0.5rem', fontSize: '1.05rem' } as const

export const nameOf = (id: (typeof TELESCOPE_IDS)[number]) => MAP_ROWS.find((r) => r.id === id)!.name

/** "Used by": the telescope names with their chapters. A planned use is marked, and nothing else is said. */
export function UsedBy({ id }: { id: string }) {
  const t = techniqueById(id)
  const ordered = TELESCOPE_IDS.map((tel) => t.uses.find((u) => u.telescope === tel)).filter((u): u is NonNullable<typeof u> => u !== undefined)
  return (
    <p style={paragraph} data-testid={`used-by-${id}`}>
      <strong>Used by:</strong>{' '}
      {ordered.map((u, i) => (
        <span key={u.telescope}>
          {i > 0 && ', '}
          {nameOf(u.telescope)} (Chapter {chapterOf(u.telescope)}
          {u.stage === 'planned' ? ', planned' : ''})
        </span>
      ))}
      .
    </p>
  )
}

/** Official pages for a card, each one read on 2026-12-24 (the module holds the page and the date). The words say what a learner will find there. */
export function Links({ items }: { items: { key: SourceKey; finds: string }[] }) {
  return (
    <p style={paragraph}>
      <strong>Want to know more?</strong>{' '}
      {items.map((it, i) => (
        <span key={it.key}>
          {i > 0 && ' · '}
          <a href={sourceOf(it.key).url} target="_blank" rel="noreferrer">
            {sourceOf(it.key).publisher}: {it.finds}
          </a>
        </span>
      ))}
    </p>
  )
}

export function Card({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <article id={`tb-${id}`} data-testid={`card-${id}`} style={{ margin: '1.25rem 0 0', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color, #ccc)' }}>
      <h5 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>{title}</h5>
      {children}
    </article>
  )
}

export const Label = ({ children }: { children: ReactNode }) => <strong>{children} </strong>

