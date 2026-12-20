import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Relativity of Time and Motion, Experiment 7, added detail (Gravity 7 standard), interface part A: the introduction's hook and one
// credited photograph. Wording approved by the owner on 2026-12-07 ("all defaults"): docs/audit/relativity-of-time-and-motion/
// 07-enrichment-draft-wording.md, sections 2 and 3.1 (Option A).
//
// CLAUDE.md §12, the rule for this page: nothing here says that the two ends are reached at different times, that the back end is first,
// that the block's own clocks put both together, or gives a time. It is about how far-apart places agree on "now".
//
// Picture (downloaded 2026-12-07 and viewed): bristol-exchange-clock.jpg, "Exchangeclock.JPG" on Wikimedia Commons, author Rodw (English
// Wikipedia), uploaded 20 April 2007; released into the public domain by its author. The file's embedded data says "Copyright 2003-2004",
// which is the camera's default string and conflicts with the Commons page; the reuse rests on the Commons declaration. A 960 x 716 px copy
// of the Commons thumbnail, with no other change. Commons says only "Showing extra hand for 'Bristol Time'"; why the hand is there is from
// the sources below. No time is read off the picture.
// Sources read on 2026-12-07 through a summarising fetch tool, then the two railway pages again in full sentences: Royal Museums Greenwich,
// "What is Greenwich Mean Time (GMT) - and why does it matter?" ("Bristol Mean Time (10 minutes behind GMT)"; "almost every town kept its own
// local time"); Science Museum Group, "'Railway Time' clock" (the Great Western Railway adopted Railway Time in November 1841).
// Our own words, not from a read page: the second paragraph's question, and "the answer is not obvious", which is only the page's own set-up.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const COMMONS_CLOCK = 'https://commons.wikimedia.org/wiki/File:Exchangeclock.JPG'

export function SimultaneityHook() {
  return (
    <div
      data-testid="simultaneity-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>A city with two times</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>One English city had two times.</strong> Until the railways came, almost every town kept its own time, set by the Sun.
        Royal Museums Greenwich says Bristol&rsquo;s was ten minutes behind Greenwich&rsquo;s. Then trains began to run on one time, so Bristol
        put a second minute hand on a clock: one for London, one for Bristol.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>How do far-apart places agree on &ldquo;now&rdquo;?</strong> You cannot just look at a faraway clock, because light and every
        other signal takes time to arrive. This chapter asks something stranger: when two things happen in two places at the same moment,
        is that a fact that everyone agrees on, however they are moving? You will guess.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: Royal Museums Greenwich&rsquo;s page on railway time and Bristol. As of December 2026.
      </p>
    </div>
  )
}

export function BristolClockFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-simultaneity/bristol-exchange-clock.jpg`}
        alt="A round clock face with Roman numerals and a crimson rim, on the stone front of a building between two pillars. It has an hour hand and two minute hands pointing in slightly different directions."
        width={960}
        height={716}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 480px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The clock on the Exchange in Bristol, with an extra minute hand for &ldquo;Bristol Time&rdquo;.</strong>{' '}
        <em>
          Credit: Rodw, via <ExternalLink href={COMMONS_CLOCK}>Wikimedia Commons</ExternalLink> (released into the public domain by its author; the
          file&rsquo;s own embedded data says &ldquo;Copyright 2003-2004&rdquo;, which conflicts with that, and is most likely the camera&rsquo;s default).
          A resized copy (960 pixels wide), with no other change.
        </em>
        <br />
        Railways ran on one time, and the extra hand let people read both.
        <br />
        &bull; <strong>Why it is here:</strong> to show that &ldquo;what time is it?&rdquo; had to be agreed between places before it had one
        answer. Nothing in the picture is about light or speed.
        <br />
        <strong>Where the real picture comes from.</strong> A <em>photograph</em> of a real clock. Why it has two hands is from the{' '}
        <strong>Royal Museums Greenwich</strong> and the <strong>Science Museum Group</strong> (the Great Western Railway adopted &ldquo;Railway
        Time&rdquo; in November 1841); the photograph&rsquo;s own page says only &ldquo;Showing extra hand for &lsquo;Bristol Time&rsquo;&rdquo;.
        Nothing was calculated or imagined by us.
      </figcaption>
    </figure>
  )
}
