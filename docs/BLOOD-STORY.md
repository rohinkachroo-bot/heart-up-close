# Step-by-step blood story — 11 October 2026

## Scope and design
Original shaded SVG cutaway with Next/Back, restart, usual/TGA selector, short plain-language captions and a moving marker. No spinning or free camera controls. The previous scanned models remain in an optional collapsed section. The story itself needs no network, account or third-party viewer.

Usual route: lower-body venous return (IVC), RA, RV, pulmonary artery, lungs, pulmonary veins/LA, LV, aorta/body. TGA shares the first three steps, then traces RV to aorta/body without a lung visit. The other TGA circuit is explained in words. Mixing connections and treatment are deliberately omitted and explicitly disclosed beside the TGA divergence. This is a postnatal teaching sequence, not fetal circulation or a heartbeat timing simulation.


## Evidence (read 11 October 2026)
- NHLBI, *How Blood Flows through the Heart*: https://www.nhlbi.nih.gov/health/heart/blood-flow — chambers, direction, valves, venae cavae, pulmonary vessels, oxygen and aorta.
- GOSH, *Transposition of the great arteries*: https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/transposition-great-arteries/ — opposite great-artery origins and separate circuits.
- Cincinnati Children's, *Transposition of the Great Arteries*: https://www.cincinnatichildrens.org/health/t/transposition — same origins and the need for mixing between circulations.

## Verification and review
23 unit tests pass, including normal route order, the exact point where the TGA route diverges, oxygen-state changes, and valid marker positions. TypeScript passes. Server rendering used to inspect exported SVG images; fixed a React SVG title warning, added visible atrioventricular openings and moved a vessel label. Static inspection is not browser interaction testing. Required control-browser remains unavailable; mobile/desktop live clicks, requestAnimationFrame movement, assistive technology and print need browser verification.

Motion only follows a button press, lasts 1.8 seconds and does not repeat. Reduced-motion preferences default to instant steps and respond to OS changes. A checkbox offers manual motion control; Finish movement jumps to the destination. Animation frames are cancelled when the step changes or the component unmounts. No notes or choices are stored by this component.

Clinical review pending. Reviewers should prioritise chamber/connection clarity, the stylised vessel arrangement, TGA mixing caveat, correct route endpoints and whether the visible moving marker actually improves family understanding. This does not establish independent clinical review or clinically exact anatomy.

## Anatomical artwork replacement — 11 October 2026

Supersedes the original homemade cutaway described above. The usual-heart journey now uses ZooFari's licensed anatomical SVG. Removed outlined text/leader-line groups and cropped surrounding space while retaining the actual chamber, valve and vessel drawing. TGA uses a separate CDC illustration supplied explicitly as CC0 on Wikimedia Commons; no change to its anatomy. A viewport crops its title/legend while retaining internal abbreviation labels. The illustrations have the same front-facing orientation but are different drawings, not a paired patient dataset.

Sources: https://commons.wikimedia.org/wiki/File:Heart_diagram-en.svg (ZooFari, CC BY-SA 3.0) and https://commons.wikimedia.org/wiki/File:D-tga-575px.jpg (CDC credited, CC0). Accessed 11 October 2026. Exact attribution/licence/change notices and original assets are in `public/heart-art/ATTRIBUTION.md`. The visual adaptation is shared under CC BY-SA 3.0; unrelated site content is not relicensed.

Highlights and movement coordinates were remapped separately to each artwork. Only selected visible routes have a moving marker. IVC-to-RA is partially hidden in both views; the usual LV-to-aorta outlet is also obscured. Those steps move the highlight and explicitly explain the hidden connection, rather than drawing through the myocardium. A separate lung scene replaces the heart during the oxygen-pickup step. The TGA caveat now correctly acknowledges ASD/PDA and purple mixing regions already present in its source artwork; it no longer says mixing is absent from the drawing.

Static SVG server-rendered contact sheet inspected across 11 heart frames (usual and TGA). Highlights checked against visible chambers/vessels; the TGA title/legend clipping was tightened to the exact viewBox. This is a technical visual inspection, not independent clinical review. Browser capability remains unavailable, so live animation, keyboard and responsive layout still need a fresh browser pass.

## Cleaner TGA image — 11 October 2026
Replaced the crowded CDC cutaway with Servier Medical Art's unlabelled TGA illustration. Normal-heart artwork and its sequence are unchanged. Exact primary source, licence and download are recorded in `public/heart-art/ATTRIBUTION.md`. New viewBox, highlight regions and RV-to-aorta animation coordinates match the 406×511 image. Connections not clearly visible (IVC-to-RA and the atrioventricular valve opening) use explicit highlight transitions rather than invented animated tracks. The mixing explanation no longer references the old image's ASD/PDA labels or arrows. The TGA status now says which blood the marker follows rather than treating the source's purple mixed blood as a measured oxygen level.
