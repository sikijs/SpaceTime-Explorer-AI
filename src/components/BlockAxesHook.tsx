// Relativity of Time and Motion, Experiment 11, added detail (Gravity 7 standard), interface part 1: the introduction's hook (Option A,
// "Shadows"). Wording approved by the owner on 2026-12-08 ("all defaults"): docs/audit/relativity-of-time-and-motion/11-enrichment-draft-wording.md,
// section 2.
//
// CLAUDE.md §12, the rule for this page: nothing here says that the block's two times come out equal. The quotation is Hermann Minkowski's 1908 lecture
// "Space and Time" in Meghnad Saha's 1920 translation (Wikisource; the sentence was checked against the raw page on 2026-12-08): "Henceforth, the old
// conception of space for itself, and time for itself shall reduce to a mere shadow, and some sort of union of the two will be found consistent with
// facts." Our own words, not from a read page: the pencil and the lamp (only a picture, and the introduction says the real change is not a turn), and
// "a few years after Einstein's first paper on relativity" (1905 to 1908, from the Fourmilab and Wikisource pages).
export function BlockAxesHook() {
  return (
    <div
      data-testid="block-axes-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>Space and time as two shadows</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>
          &ldquo;Henceforth, the old conception of space for itself, and time for itself shall reduce to a mere shadow.&rdquo;
        </strong>{' '}
        Hermann Minkowski said this in a lecture in 1908, a few years after Einstein&rsquo;s first paper on relativity. (Meghnad Saha&rsquo;s 1920 English
        translation.)
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>A shadow of what?</strong> Hold a pencil in front of a lamp. Its shadow on the table is short; its shadow on the wall is long. It is the
        same pencil, and neither shadow is the pencil. Minkowski&rsquo;s idea was that your &ldquo;space&rdquo; and your &ldquo;time&rdquo; are like those
        two shadows of one thing, and that someone moving past you has their own pair, cast from a different angle. This chapter ends by asking how to turn
        one pair of numbers into the other.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: Hermann Minkowski&rsquo;s 1908 lecture &ldquo;Space and Time&rdquo; (Meghnad Saha&rsquo;s 1920 translation). As of December 2026.
      </p>
    </div>
  )
}
