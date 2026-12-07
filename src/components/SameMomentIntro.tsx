// Relativity of Time and Motion, Experiment 9, added detail (Gravity 7 standard), interface part A: the introduction's hook.
// Wording approved by the owner on 2026-12-07 ("all defaults"): docs/audit/relativity-of-time-and-motion/09-enrichment-draft-wording.md, section 2
// (Option A).
//
// CLAUDE.md §12, the rule for this page: nothing here says that the line through the two dots leans or is flat, and no lean or time is given. It is only about
// what "at the same time" means.
//
// Source: Einstein, "On the Electrodynamics of Moving Bodies" (1905), section 1, "Definition of Simultaneity", Fourmilab's English text
// (https://www.fourmilab.ch/etexts/einstein/specrel/www/). Quoted on 2026-12-07 through a summarising fetch tool, which gave exact fragments: "If, for instance,
// I say, 'That train arrives here at 7 o'clock,'" and "The pointing of the small hand of my watch to 7 and the arrival of the train are simultaneous
// events." The quotation below is the second fragment, from "the pointing". To be checked against the live page.
// Our own words, not from a read page: "Every 'when' is really an 'at the same time as'" (our summary of the quoted lines) and the second paragraph.

export function SameMomentHook() {
  return (
    <div style={{ marginBottom: '1.25rem', fontSize: '1rem', lineHeight: 1.65 }}>
      <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
        <strong>When does a train arrive? Einstein began with that question.</strong> In 1905 he asked what we mean when we say
        &ldquo;That train arrives here at 7 o&rsquo;clock.&rdquo; We mean, he wrote, that &ldquo;the pointing of the small hand of my
        watch to 7 and the arrival of the train are simultaneous events.&rdquo; Every &ldquo;when&rdquo; is really an &ldquo;at the same
        time as&rdquo;.
      </p>
      <p style={{ marginTop: 0, marginBottom: 0 }}>
        <strong>That is easy when both things happen in one place.</strong> The hard part is two things in two different places: a flash
        here, a flash a long way off. When can you say they happened at the same moment, and does everyone have to agree? This chapter
        asks you to guess how one picture shows the answer.
      </p>
    </div>
  )
}
