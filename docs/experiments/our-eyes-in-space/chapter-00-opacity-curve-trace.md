# Chapter 0 — Traced opacity curve (DRAFT for the owner's approval)

**Status: DRAFT data for the owner to approve before it goes into the physics module. Not used anywhere yet.**

## What this is

The curve behind NASA's chart of atmospheric opacity (0% = light reaches the ground, 100% = fully blocked), for light coming down to the ground, at 131 wavelengths from 0.1 nm to 1 km (steps of 0.1 in log10 wavelength in metres).

## How it was made (2026-12-20)

1. The chart is a Wikimedia Commons vector file (`File:Atmospheric_electromagnetic_opacity.svg`, vectorised by Mysid in 2008 from a NASA image; marked public domain as NASA material). Its brown filled shape is a path of straight lines and Bézier curves; its outline was read from the file's own coordinates, not by eye.
2. Axes were calibrated from the chart's own tick marks: y = 1127.68 is 100%, y = 1266.97 is 50%, y = 1406.26 is 0%; the 14 wavelength ticks (0.1 nm to 1 km) are 99.66 units apart per factor of ten.
3. The outline was sampled densely and reduced to one opacity per grid wavelength (the median of the outline within ±0.05 of the grid point). The outline doubles back on itself in a few places (sharp cut-offs, narrow infrared windows), so the grid smooths very sharp spikes narrower than 0.1 in log wavelength. This is a limit of the method.

## What it is not

- It is **an illustration drawn by NASA, not a measurement set** (no numeric dataset exists; source check, gaps). It is for sea level, a clear day, and shows no weather, season or place.
- Opacity near the narrow infrared windows and the microwave bumps is approximate. Nothing here is more exact than the picture it came from.
- The agent has **not** checked the Wikimedia vector against the original NASA JPG (the original file's page was not fetched), so any difference between them is unchecked.

## The numbers

| log10 λ (m) | Wavelength | Opacity | | log10 λ (m) | Wavelength | Opacity | | log10 λ (m) | Wavelength | Opacity |
|---|---|---|---|---|---|---|---|---|---|---|
| -10.0 | 0.1 nm | 100% | | -5.6 | 2.51 µm | 59% | | -1.2 | 63.1 mm | 0% |
| -9.9 | 0.126 nm | 100% | | -5.5 | 3.16 µm | 79% | | -1.1 | 79.4 mm | 0% |
| -9.8 | 0.158 nm | 100% | | -5.4 | 3.98 µm | 57% | | -1.0 | 100 mm | 0% |
| -9.7 | 0.2 nm | 100% | | -5.3 | 5.01 µm | 44% | | -0.9 | 126 mm | 0% |
| -9.6 | 0.251 nm | 100% | | -5.2 | 6.31 µm | 76% | | -0.8 | 158 mm | 0% |
| -9.5 | 0.316 nm | 100% | | -5.1 | 7.94 µm | 66% | | -0.7 | 200 mm | 0% |
| -9.4 | 0.398 nm | 100% | | -5.0 | 10 µm | 16% | | -0.6 | 251 mm | 0% |
| -9.3 | 0.501 nm | 100% | | -4.9 | 12.6 µm | 18% | | -0.5 | 316 mm | 0% |
| -9.2 | 0.631 nm | 100% | | -4.8 | 15.8 µm | 27% | | -0.4 | 398 mm | 0% |
| -9.1 | 0.794 nm | 100% | | -4.7 | 20 µm | 88% | | -0.3 | 501 mm | 0% |
| -9.0 | 1 nm | 100% | | -4.6 | 25.1 µm | 68% | | -0.2 | 631 mm | 0% |
| -8.9 | 1.26 nm | 100% | | -4.5 | 31.6 µm | 77% | | -0.1 | 794 mm | 1% |
| -8.8 | 1.58 nm | 100% | | -4.4 | 39.8 µm | 91% | | -0.0 | 1 m | 1% |
| -8.7 | 2 nm | 100% | | -4.3 | 50.1 µm | 99% | | 0.1 | 1.26 m | 1% |
| -8.6 | 2.51 nm | 100% | | -4.2 | 63.1 µm | 100% | | 0.2 | 1.58 m | 1% |
| -8.5 | 3.16 nm | 100% | | -4.1 | 79.4 µm | 100% | | 0.3 | 2 m | 1% |
| -8.4 | 3.98 nm | 100% | | -4.0 | 100 µm | 100% | | 0.4 | 2.51 m | 1% |
| -8.3 | 5.01 nm | 100% | | -3.9 | 126 µm | 100% | | 0.5 | 3.16 m | 1% |
| -8.2 | 6.31 nm | 100% | | -3.8 | 158 µm | 100% | | 0.6 | 3.98 m | 1% |
| -8.1 | 7.94 nm | 100% | | -3.7 | 200 µm | 100% | | 0.7 | 5.01 m | 1% |
| -8.0 | 10 nm | 100% | | -3.6 | 251 µm | 100% | | 0.8 | 6.31 m | 1% |
| -7.9 | 12.6 nm | 100% | | -3.5 | 316 µm | 100% | | 0.9 | 7.94 m | 1% |
| -7.8 | 15.8 nm | 100% | | -3.4 | 398 µm | 100% | | 1.0 | 10 m | 1% |
| -7.7 | 20 nm | 100% | | -3.3 | 501 µm | 100% | | 1.1 | 12.6 m | 1% |
| -7.6 | 25.1 nm | 100% | | -3.2 | 631 µm | 100% | | 1.2 | 15.8 m | 21% |
| -7.5 | 31.6 nm | 100% | | -3.1 | 794 µm | 100% | | 1.3 | 20 m | 77% |
| -7.4 | 39.8 nm | 100% | | -3.0 | 1 mm | 100% | | 1.4 | 25.1 m | 96% |
| -7.3 | 50.1 nm | 100% | | -2.9 | 1.26 mm | 100% | | 1.5 | 31.6 m | 100% |
| -7.2 | 63.1 nm | 100% | | -2.8 | 1.58 mm | 100% | | 1.6 | 39.8 m | 100% |
| -7.1 | 79.4 nm | 100% | | -2.7 | 2 mm | 97% | | 1.7 | 50.1 m | 100% |
| -7.0 | 100 nm | 100% | | -2.6 | 2.51 mm | 88% | | 1.8 | 63.1 m | 100% |
| -6.9 | 126 nm | 100% | | -2.5 | 3.16 mm | 63% | | 1.9 | 79.4 m | 100% |
| -6.8 | 158 nm | 100% | | -2.4 | 3.98 mm | 71% | | 2.0 | 100 m | 100% |
| -6.7 | 200 nm | 99% | | -2.3 | 5.01 mm | 85% | | 2.1 | 126 m | 100% |
| -6.6 | 251 nm | 95% | | -2.2 | 6.31 mm | 90% | | 2.2 | 158 m | 100% |
| -6.5 | 316 nm | 84% | | -2.1 | 7.94 mm | 69% | | 2.3 | 200 m | 100% |
| -6.4 | 398 nm | 36% | | -2.0 | 10 mm | 46% | | 2.4 | 251 m | 100% |
| -6.3 | 501 nm | 8% | | -1.9 | 12.6 mm | 55% | | 2.5 | 316 m | 100% |
| -6.2 | 631 nm | 12% | | -1.8 | 15.8 mm | 55% | | 2.6 | 398 m | 100% |
| -6.1 | 794 nm | 24% | | -1.7 | 20 mm | 24% | | 2.7 | 501 m | 100% |
| -6.0 | 1 µm | 17% | | -1.6 | 25.1 mm | 8% | | 2.8 | 631 m | 100% |
| -5.9 | 1.26 µm | 36% | | -1.5 | 31.6 mm | 2% | | 2.9 | 794 m | 100% |
| -5.8 | 1.58 µm | 38% | | -1.4 | 39.8 mm | 0% | | 3.0 | 1 km | 100% |
| -5.7 | 2 µm | 84% | | -1.3 | 50.1 mm | 0% | | |  | |

## Band summaries from the traced curve (used for the verdict table)

| Band (range used) | Lowest | Average | Highest | Verdict |
|---|---|---|---|---|
| X-ray (0.03 to 3 nm) | 100% | 100% | 100% | mostly blocked |
| Ultraviolet (3 nm to 0.36 µm) | 84% | 99% | 100% | mostly blocked |
| Visible (380 to 700 nm) | 8% | 19% | 36% | mostly reaches (the chart: with some distortion) |
| Infrared (0.7 to 100 µm) | 17% | 62% | 100% | partly (narrow windows between absorbed stretches) |
| Microwave (1 mm to 1 m) | 0% | 34% | 100% | partly (blocked at the short end, clear by about 4 cm) |
| Radio (1 m to 1 km) | 1% | 58% | 100% | mostly reaches up to about 15 m, blocked beyond about 25 m |

**Notes.** The curve is also fully blocked from about 60 µm to about 2 mm, which falls in NASA's infrared and microwave ranges depending on the boundary chosen (the infrared range above ends at 100 µm, the microwave range starts at 1 mm; the stretch in between is left to the curve). Gamma rays have no range on NASA's page; the curve's short end (to 0.1 nm) is 100% blocked, and the page says gamma rays are shorter still.

## Questions for the owner

1. Approve the method and these numbers as the basis for Part 2 (with the "NASA's picture, approximate" label on the page)?
2. Should the stretch between 100 µm and 1 mm (fully blocked) get its own label ("far infrared and sub-millimetre") or stay inside the two neighbouring bands?
3. The band summaries use NASA's mixed ranges; keep them, or choose one set of boundaries?
