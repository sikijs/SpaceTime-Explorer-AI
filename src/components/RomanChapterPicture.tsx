import type { ReactNode } from 'react'
import type { LookFor } from './WideBinariesExperiment'
import { LookForList } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 8 (Roman): one credited NASA picture with its caption. Wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Every picture is shown at a size that NASA offers, or reduced in size (and, if its format was changed, saved as a JPEG) with nothing else changed, under NASA's media guidelines (NASA content is generally not
// subject to copyright in the United States; NASA should be acknowledged as the source). The credit is copied as NASA prints it. A picture that is an artist's concept or a simulation says so in `kind`.

const BASE = import.meta.env.BASE_URL
export const NASA_GUIDELINES_URL = 'https://www.nasa.gov/nasa-brand-center/images-and-media/'

export interface RomanPictureProps {
  file: string
  width: number
  height: number
  alt: string
  /** The picture's title, as NASA gives it. */
  title: string
  /** The credit line, copied as NASA prints it. */
  credit: string
  date: string
  pageUrl: string
  pageLabel?: string
  /** What was done to the file: nothing, or a reduction in size (with the original size). */
  change: { kind: 'unchanged'; offered: string } | { kind: 'reduced'; from: string; to: string; savedAsJpeg?: boolean }
  /** What the picture is: a real photograph, a real observation, an artist's concept, or a simulation. */
  kind?: 'photograph' | 'observation' | 'artist' | 'simulation'
  /** The plain words that say what is in it. */
  children: ReactNode
  /** Optional "what to look for" items, each in three parts. */
  look?: LookFor[]
  maxWidth?: number
}

const KIND_LABEL: Record<NonNullable<RomanPictureProps['kind']>, string> = {
  photograph: 'A photograph.',
  observation: 'A real observation by Roman.',
  artist: 'An artist’s concept, not a photograph.',
  simulation: 'A simulation, not a real observation.',
}

export function RomanPicture({ file, width, height, alt, title, credit, date, pageUrl, pageLabel = 'NASA’s page for the picture', change, kind = 'photograph', children, look, maxWidth }: RomanPictureProps) {
  const changeText = change.kind === 'unchanged' ? `shown unchanged at the size that NASA offers, ${change.offered}` : `reduced in size (from ${change.from} to ${change.to}${change.savedAsJpeg ? ' and saved as a JPEG' : ''}) with nothing else changed`
  return (
    <figure style={{ margin: '1.25rem 0', padding: 0 }} data-testid="roman-picture">
      <img
        src={`${BASE}images/our-eyes-roman/${file}`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: `min(100%, ${maxWidth ?? width}px)` }}
      />
      <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }}>
        <strong>{title}.</strong> <strong>{KIND_LABEL[kind]}</strong> {children}{' '}
        <em>
          Image: {credit}, “{title}”, {date}, {changeText}. See{' '}
          <a href={pageUrl} target="_blank" rel="noopener noreferrer">
            {pageLabel}
          </a>{' '}
          and{' '}
          <a href={NASA_GUIDELINES_URL} target="_blank" rel="noopener noreferrer">
            NASA’s media guidelines
          </a>
          : NASA content is “generally not subject to copyright in the United States”, and “NASA should be acknowledged as the source”.
        </em>
        {look && look.length > 0 && (
          <>
            <br />
            <strong>What to look for.</strong>
            <LookForList items={look} />
          </>
        )}
      </figcaption>
    </figure>
  )
}
