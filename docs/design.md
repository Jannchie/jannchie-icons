# Design rules

How icons are drawn on the 24 × 24 canvas. Naming rules are in [naming.md](naming.md).

## Canvas and padding

- The canvas is 24 × 24 units. At 24 px on a 1× screen one unit is one pixel.
- Ink means the visible stroke, including half the stroke width on each side of the path.
- Keep ink at least **2 units** from every canvas edge. Content lives in the central 20 × 20 area.
- Round and diagonal shapes (circles, triangles, slanted strokes) may overshoot to **1.5 units** from the edge so they look as large as squares. Never go closer than 1.
- Center the content. If the ink box is narrower or shorter than 20, put the same space on both sides. Do not shift a shape half a unit off center only to land a centerline on a .5 coordinate.
- Use the space: every icon should reach the 2-unit padding on at least one side, so a centered drawing does not look a size smaller than its neighbors. A full square body may stop at 3 instead, because a square that fills 20 × 20 looks larger than a circle of diameter 20.
- These are a baseline, not a hard rule. Keep an exception when it has a reason, and say why in a comment:
  - small marks that are small by nature (chevrons, carets, dots, a lone minus, punctuation);
  - sign sets drawn at one shared glyph size (letters, kana, hexagrams, notation);
  - members of a family that stay the same size as the rest of the family;
  - long thin rows such as list lines, which may stop at 3.
  - wide bodies (the folder) may go out to 1.5 on the left and right, so that their width is a multiple of 3 (see Pixel alignment): a 21-wide body at 1.5–22.5 keeps both sides sharp at 16 px, a 20-wide one at 2–22 cannot.

## Stroke weights grow inward

- Weights are light 1, regular 1.5 (default) and bold 2, in canvas units.
- Fix the **outer edge** of the ink and let heavier weights grow inward. A frame whose outer edge sits at 2 has its centerline at `2 + stroke / 2`: 2.5 for light, 2.75 for regular, 3 for bold.
- Write this in the icon itself. Every draw function receives `stroke`; use `h = stroke / 2` for the offsets:

  ```js
  export default ({ stroke }) => {
    const h = stroke / 2
    return [`M${3 + h} 6H${21 - h}`] // ink from 3 to 21 at every weight
  }
  ```

- The render pipeline does not inset shapes automatically. Each icon decides which edges stay fixed and which parts (centered symbols, inner details) keep their centerlines.

## Pixel alignment

- Hinting shifts the whole icon by less than half a device pixel so that one edge of each horizontal and vertical stroke lands on the pixel grid. Stroke widths are not rounded; they only have a 0.5 px floor.
- At 24 px, shapes whose outer edges sit on whole units stay sharp on both sides once hinted, because the shift needed for the left edge also fits the right edge.
- At 16 px one unit is 2/3 of a pixel, so the shift can only put both sides of a frame on the pixel grid when the distance between its outer edges is a multiple of 1.5. A 2–22 frame (20 wide, 13.33 px) always has one blurred side. Make the outer size of frames and bodies a multiple of 3 (15, 18, 21): such sizes are sharp at 16, 24 and 32 px. Examples: the file paper is 4.5–19.5 × 3–21, the folder 1.5–22.5 × 3–21, the AI task icons mostly 3–21.
- At 16 px the regular stroke (1.5) is exactly one pixel. An inner horizontal or vertical line fills one pixel column when its centerline is 1.5 · n + 0.75 away from the frame's outer edge (the file fold lines at 14.25 / 8.25).
- Icons that stand on the ground line (`groundLine(stroke)` in `src/scene.js`, ink 2–22 with its bottom edge on 22) place every horizontal and vertical line on a 1.5 grid measured from the canvas edges (walls at 3 + 1.5n, floors and roofs at 22 − 1.5n), so each line is one pixel at 16 px. `lane(edge, dir, stroke)` in `src/geometry.js` fixes whichever side of that edge is on a whole unit, which keeps light-weight centerlines on .5. Wide bodies span 3–21, medium ones 4.5–19.5, towers 6–18; flat roofs stop at 2.5.
- Evenly spaced rows (lists, alignment icons) share one pixel phase. Space them 6 units apart so they hit whole pixels at 16, 20 and 24 px.

## Gaps

- Leave a visible gap of at least 0.5 between strokes at regular and 0.25 at bold. `pnpm audit:icons` reports smaller gaps, but they are a hint: accept crowding that does not hurt recognition.

## Drawing

- Show the object, not the action, and use the convention people already know (gear for settings, magnifier for search). A concept of its own is a known object plus a badge.
- Lay out every icon from this grid and the series' shared parts. Never write out path data remembered from another icon library: it copies a licensed drawing and carries that library's proportions.
- Center asymmetric shapes by their visual mass, not their bounding box.
- Corner badges (`withBadge`, `withBadgeTop`, `fitBadge` in `src/corner.js`) sit with their ink against the corner, and the frame breaks a `GAP` around the ink. Flat or narrow marks (minus, ellipsis, exclamation) would then lie along a frame edge and read as a broken or dotted edge, so they take the place of a stand-in (`STAND_IN`: plus, or question for the exclamation): same position, size and break as the stand-in, with the break cut around a box rather than the ink, and the mark drawn at the stand-in's center, floating in the open corner.

## Fill variant

- An icon gets a fill version by exporting `fill` next to its default export. It receives `{ radius, stroke, weight, sharp }` and returns paths like the outline, marked with the helpers in `src/solid.js`:
  - `solid(d)`: a closed area, plus half a stroke around its edge. Use the same outline path as the stroke version, so the ink edge stays where the outline's ink edge is.
  - plain paths: lines, drawn as their stroke shape (dots, `detail`, `badge` and `thin` widths work as in the outline).
  - `knock(d)`: removes the stroke shape of a line from everything drawn before it.
  - `hole(d)`: removes a closed area plus half a stroke. To get a hole as large as the inside of an outline shape, pass that shape inset by half a stroke.
- Paths apply in order: lay down the solid body, knock out the details, then add lines that should stay whole (a ground line drawn after the door hole is not cut by it).
- Draw the fill by hand from the outline's geometry, not by filling every closed path. Keep the outer silhouette of the outline; turn inner lines into knock-outs; keep parts that read as lines in the outline (eaves, handles, hanging rings) as lines.
- Separate parts cleanly. A knock-out that divides parts runs all the way through and out past the outline (`through` in `src/geometry.js` extends a segment); never stop it a stroke short inside the solid, which leaves a dead-end slot and a thin bridge. Separate objects that share edges in the outline (podium pillars, grid cells, layout panes) are drawn as separate blocks with their own corners and a `GAP` between them (`tile` and `spans` in `src/solid.js`). A face in front keeps its whole shape and the part behind clears a `GAP` around it (`stacked`, e.g. a cylinder's top ellipse). Where a gap meets a slanted edge, cut it parallel to the edge with an exact region (`cutout`).
- A knocked-out line that runs into the outer edge splits the shape. Stop it one stroke short of the edge when the parts should stay connected (the calendar header line).
- Corners that are features of the shape (a speech-bubble tail) keep their small fixed radius (`crisp`), as in the outline.
- Series (folder, file, chat, mail, calendar, monitor, book, briefcase, shield) define their fill once, as `fillParts(radius, stroke)` in the series module: `body` is the solid shape with its knock-outs, `lines` are parts that stay whole (hanging rings, the monitor stand, the briefcase handle) and are drawn last. Icons in a series use the helpers in `src/solid.js`:
  - `plainFill(parts)` for the plain icon;
  - `centerFill(parts, symbol)` for a centered symbol, which is knocked out of the body;
  - `withBadge(…, { fill: true })` / `withBadgeTop(…, { fill: true })` for a corner badge: same placement as the outline, the body clears a `GAP` around the badge (`clear`: closed parts of the badge are cleared with their inside), then the badge is drawn as lines. `badgeFill` also takes the corner (`'bottom'` or `'top'`): the cleared area is swept toward that outer corner, so toward the body the badge reads as a thin outline, and no thin strip of body is left between the badge and the outer edge.
- `-off` icons use `offFill(baseFill)` from `src/off.js`: the base fill clears a `GAP` on both sides of the slash, then the slash is drawn.
- `src/fill.js` computes the result with Clipper2 and fits arcs and cubic curves back into the polyline output. The preview site computes it live; the published package carries precomputed path data in the `@jannchie/icons/fill` entry, so the package does not depend on Clipper2 and outline-only bundles do not carry fill data. `pnpm test` checks that every fill renders at all 15 settings and that the fitted path stays on the computed outline.

## Checking

- `pnpm margins [name prefix...]` lists the ink margins of every icon (or of the named ones).
- `pnpm audit:icons` runs the grid, cap and crowding audits against their baselines.
- `pnpm sheet <name prefix...> --with a,b` renders a PNG contact sheet into `.sheets/`: each icon at 96 px with the canvas and 2-unit padding drawn, and hinted at 24 and 16 px with hard pixels, outline and fill. `--with` adds neighbors to every page. Options: `--weight`, `--radius`, `--dark`, `--out`. `pnpm sheet --grid [--fill] [name prefix...]` renders a compact overview, 120 icons a page at 24 and 16 px, for a pass over the whole library. Sharp-corner dots (zero-length square caps) do not show on sheets; librsvg drops them, browsers draw them.
- The numbers do not show whether an icon reads. Look at every new or redrawn icon on a sheet next to 2–3 neighbors: icons of the same series, or of similar shape (a new round icon beside `clock` or `globe`). Check that it can be named at 16 px without its label, that it looks as large and as dark as the neighbors, that gaps stay open at 16 px, and that the fill still reads as the object.
