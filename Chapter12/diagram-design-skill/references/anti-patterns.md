# Anti-Patterns

Specific things that make diagrams look amateur. Each entry has the **mistake**, **why it's bad**, and **the fix**.

## Visual clutter

### Drop shadows / gradients / 3D bevels / glows
- **Why bad:** screams "PowerPoint 2007."
- **Fix:** flat fills only. `roughness: 0`, no special effects.

### Every node a different color (rainbow diagrams)
- **Why bad:** color must encode something. If 8 nodes have 8 colors, the legend is overwhelmed and the colors mean nothing.
- **Fix:** group nodes by role (service / datastore / external) and color by role. Max 4 hues.

### Container boxes around container boxes around container boxes
- **Why bad:** visual noise unless each layer encodes a distinct concept.
- **Fix:** one nesting layer per logical level. AWS Account → VPC → Subnet is fine. "Box around the box because it looks more professional" is not.

### Cute shapes (cloud-shaped containers, starburst callouts)
- **Why bad:** distracting unless the shape genuinely encodes the concept (cloud for cloud-resource, e.g., S3).
- **Fix:** rectangles, ellipses, diamonds. Stop there.

## Typography failures

### Mixed fonts in the same diagram
- **Why bad:** jarring. Excalifont next to Helvetica reads as "I changed my mind halfway through."
- **Fix:** ONE primary font per diagram. Cascadia is the only acceptable secondary, and only for code tokens.

### Centered multi-line body text inside boxes
- **Why bad:** unreadable. Eye can't find the start of each line.
- **Fix:** left-align body. Center only single-line headers.

### Tiny edge labels at 8px
- **Why bad:** invisible at export resolution and at projector distance.
- **Fix:** minimum 11px. If it doesn't fit at 11px, the layout has too much packed in.

### Title same size as node labels
- **Why bad:** no hierarchy. Eye has nowhere to land.
- **Fix:** locked scale: title 36 / node-title 16. The 20-point gap establishes hierarchy.

### Setting `width` on text elements in Excalidraw
- **Why bad:** Excalidraw clips text to the specified width. Labels truncate silently.
- **Fix:** ALWAYS omit `width` on `text` elements. Let auto-size work.

## Color failures

### Pure saturated primaries
- **Why bad:** `#FF0000`, `#0000FF`, `#00FF00` look like MS Paint.
- **Fix:** use a real palette (Tailwind, Open Color, Radix). Stick to the 100/700/900 tiers.

### Black borders everywhere
- **Why bad:** harsh, dated. Looks 2010s.
- **Fix:** slate-700 (`#334155`) for neutrals; hue-700 for colored nodes.

### Red used for both "error path" and "important callout"
- **Why bad:** viewer can't disambiguate. Is it an error? Or is it just emphasized?
- **Fix:** pick one meaning per color. If you need emphasis without "error," use a darker neutral or a saturated primary.

### Light text on light fill (failed contrast)
- **Why bad:** unreadable. Often happens with brand-color middle tones (`#94A3B8` text on `#F1F5F9` fill).
- **Fix:** dark text on light fills (slate-900 on slate-100), white text on dark fills (white on slate-700).

### Communicating state with color alone
- **Why bad:** breaks for colorblind viewers (~8% of men), printed docs, projectors.
- **Fix:** always pair color with a glyph (`✓`, `✗`, `!`) or text label.

## Layout failures

### Nodes not aligned to any grid
- **Why bad:** "drift" of a few pixels off-axis. The eye picks this up immediately and reads as careless.
- **Fix:** snap everything to 20px grid. Use Excalidraw's align tools (`Alt+A`).

### Inconsistent node sizes for the same concept
- **Why bad:** if A and B are both "services," but A is 200×60 and B is 240×80, viewer infers a difference that isn't there.
- **Fix:** same concept = same size. Always.

### Cramped layout (no margin, nodes touching)
- **Why bad:** reads as "dumped."
- **Fix:** 64px outer margin, 24-40px between sibling nodes, 64-96px between groups.

### Title floating in the middle of the canvas
- **Why bad:** no anchor. Reader can't tell where the diagram starts.
- **Fix:** title at top-left, 30-50px below the canvas top edge.

### Implicit time direction inconsistent
- **Why bad:** sometimes left → right, sometimes top → down within the same diagram. Reader has to re-orient.
- **Fix:** pick one direction. Stick to it.

### Stacking elements at the same position
- **Why bad:** elements overlap silently. Not visible until you screenshot.
- **Fix:** describe_scene or screenshot after each batch. Verify no overlap.

## Arrow failures

### Arrows crossing other arrows or piercing through unrelated nodes
- **Why bad:** spaghetti diagram.
- **Fix:** redesign the layout. If you can't route without crossing, the layout is wrong.

### Arrows starting/ending in mid-air (not anchored to a node edge)
- **Why bad:** unclear what the arrow connects.
- **Fix:** every arrow has a clear source edge and target edge. Use `startElementId`/`endElementId` for binding when possible.

### Bidirectional arrows (`↔`)
- **Why bad:** lazy shorthand. Hides whether the relationship is symmetric or has different semantics each direction.
- **Fix:** always two separate arrows. Each can have its own label.

### Mixed routing styles (orthogonal + diagonal in same diagram)
- **Why bad:** strongest amateur tell.
- **Fix:** pick ONE style and stick to it.

### Arrows entering a node from inside its border
- **Why bad:** anchor drift. Looks broken.
- **Fix:** verify the start/end coordinates land on the EDGE of the target box, not 5px inside.

## Conceptual failures

### "God diagram" trying to show everything
- **Why bad:** trying to show architecture + deployment + data flow + team ownership on one canvas.
- **Fix:** split into multiples. Each diagram answers ONE question.

### No legend when 5+ visual encodings are in use
- **Why bad:** viewer can't decode without context.
- **Fix:** keep encodings ≤ 3, OR add a legend in a corner. Don't make the viewer guess.

### Hub-and-spoke layout used to imply equivalence between non-equivalent concepts
- **Why bad:** suggests all spokes are the same kind of thing when they're not.
- **Fix:** use a layered or grouped layout instead. Hub-and-spoke ONLY for genuinely symmetric relationships.

### Decision tree where "yes" and "no" branches aren't consistently placed
- **Why bad:** viewer has to re-read each diamond to figure out which branch is which.
- **Fix:** "yes" always RIGHT or DOWN-RIGHT. "no" always LEFT or DOWN-LEFT.

### Diagram has more text than visuals
- **Why bad:** if the diagram is mostly text, write a doc instead.
- **Fix:** text inside a node ≤ 5 lines. If you need more, link out to a doc.

## Excalidraw-specific footguns

### `text` field on background zone rectangles
- **Why bad:** Excalidraw centers the bound label inside the rectangle, overlapping all the inner contents.
- **Fix:** use a free-standing text element at the zone's top-left corner. Don't bind text to background containers.

### Auto-push from frontend overwriting REST changes
- **Why bad:** if a browser tab is open, it auto-pushes its in-memory state to the server, clobbering anything you POSTed via `/api/elements/sync`.
- **Fix:** use `/api/elements/batch` (broadcasts to frontend over WebSocket — frontend adopts new elements). Or close the browser before sync.

### Number-typed `fontFamily`
- **Why bad:** Excalidraw expects a string. Numeric `fontFamily: 1` may render differently or fail silently.
- **Fix:** always pass `fontFamily: "1"` (or `"2"` / `"3"`) as a STRING.

### Re-syncing after clearing causes duplicate text elements
- **Why bad:** Excalidraw caches bound text elements; on resync they re-inject.
- **Fix:** don't put labels on background zones (see above). Use free-standing text elements.

### Server is in-memory only — restart loses everything
- **Why bad:** kill the server → state gone. Even snapshots are in-memory.
- **Fix:** export to `.excalidraw` file periodically (`mcp__excalidraw__export_scene` with filePath). Re-import on next session.

## Smell test before shipping

Ask yourself:
1. Could a stranger describe this diagram in one sentence?
2. Is there ONE hero element, or is everything competing for attention?
3. Are colors meaningful, or just decorative?
4. Is the type hierarchy obvious (title much bigger than body)?
5. Do all arrows route cleanly with zero crossings?
6. Is there enough whitespace?

If any "no" — fix before shipping.
