import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Relativity of Time and Motion, Experiment 8, added detail (Gravity 7 standard), interface part A: the introduction's hook and one credited image.
// Wording approved by the owner on 2026-12-07 ("all defaults"): docs/audit/relativity-of-time-and-motion/08-enrichment-draft-wording.md, sections 2
// (Option A) and 3.1.
//
// CLAUDE.md §12, the rule for this page: nothing here says which worldline the light crosses first, that the back end's is crossed first, or gives a
// time, and nothing joins the two dots (that "same moment" line is Relativity 9's prediction). It is about how a graph of position against time is read.
//
// Picture (downloaded 2026-12-07 and viewed): marey-ibry-train-graph.png, "Ibry's Visual Train Schedule.png" on Wikimedia Commons, by Etienne-Jules Marey
// (1830 to 1904), 1878, from "La Methode graphique" (page 20 per Commons; a sister file says 1879), public domain (PD-old-100-expired: the author died in
// 1904 and the work was published before 1931), no restrictions listed. Commons says only "A train schedule designed by Ibry and published by Etienne-Jules
// Marey in his book on data visualizations". What I saw when I looked at it: the hours (6, 7 ... MIDI ... MINUIT ... 6) run across the top and bottom, the
// stations run down the left side from PARIS at the top to LYON Perrache (512 km) at the bottom, and the printed caption says "Fig. 7. Graphique de la
// marche des trains sur un chemin de fer, d'apres la methode de Ibry." That each slanted line is a train and that two lines crossing are two trains meeting
// is OUR reading of the picture. Resized from 1908 x 1077 to 1300 x 734 px, with no other change.
// Our own words, not from a read page: the second paragraph of the hook, "each slanted line is a train", "where two lines cross, two trains meet".

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const COMMONS_MAREY = "https://commons.wikimedia.org/wiki/File:Ibry%27s_Visual_Train_Schedule.png"

export function TimetableHook() {
  return (
    <div
      data-testid="timetable-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>A timetable drawn as a picture</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>In the 1870s, a French scientist drew a train timetable as a picture.</strong> Étienne-Jules Marey published it, from a design by
        Ibry. Along the top are the hours of the day. Down the side are the stations from Paris to Lyon. Each slanted line is a train: where two lines
        cross, two trains pass each other.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>Could one picture like this show where a flash of light meets the two ends of a moving block?</strong> In this chapter we draw one,
        with a flash of light and a block instead of trains. One thing is turned around: here, time runs up the page. You will guess where the light
        and the block&rsquo;s two ends cross.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: Marey&rsquo;s &ldquo;La M&eacute;thode graphique&rdquo; (1878), as shown on Wikimedia Commons. As of December 2026.
      </p>
    </div>
  )
}

export function TimetableFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-diagrams/marey-ibry-train-graph.png`}
        alt="A black-and-white drawing of a train timetable as a graph: a dense grid of thin vertical lines with the hours of the day along the top and bottom, a list of station names down the left side from Paris to Lyon, and many straight lines slanting up and down across the grid, one for each train."
        width={1300}
        height={734}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 760px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A train timetable drawn as a graph by Ibry, published by Étienne-Jules Marey in &ldquo;La Méthode graphique&rdquo; (1878).</strong>{' '}
        <em>
          Credit: Étienne-Jules Marey, via <ExternalLink href={COMMONS_MAREY}>Wikimedia Commons</ExternalLink> (public domain). A resized copy (1,300
          pixels wide), with no other change.
        </em>
        <br />
        <strong>What you are looking at.</strong> The hours of the day run across the top and bottom, from 6 in the morning through{' '}
        <em>midi</em> (noon) and <em>minuit</em> (midnight) to 6 again. The stations run down the left side, from Paris at the top to Lyon at the
        bottom. Each slanted line is one train going one way, and a train going the other way slants the other way. Where two lines cross, two trains
        meet.
        <br />
        &bull; <strong>Why it is here:</strong> to show a picture of this kind, in use more than a century and a half ago, before you are asked to read
        one. <strong>One difference to hold on to:</strong> in this drawing time runs across and place runs down. On this page&rsquo;s diagram it is the
        other way round: position runs across and time runs up.
        <br />
        <strong>Where the real picture comes from.</strong> A <em>drawing</em> made for a real railway line, published in a book in 1878. The words
        under the picture in the book (&ldquo;Graphique de la marche des trains sur un chemin de fer, d&rsquo;après la méthode de Ibry&rdquo;) are the
        book&rsquo;s own. What each line and each axis means in this caption is <strong>our reading of the picture</strong>; the Commons page says
        only that it is a train schedule by Ibry published by Marey. Nothing was calculated or imagined by us.
      </figcaption>
    </figure>
  )
}
