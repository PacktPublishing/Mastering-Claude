# Design Principles for Diagrams

Principles from Edward Tufte, Alberto Cairo, and Cole Knaflic, distilled for **flow, architecture, framework, and decision-tree diagrams** (not statistical charts).

## 1. Data-ink ratio (Tufte)

Every stroke on the canvas should carry meaning. Decorative shadows, gradients, 3D bevels, glows, redundant icons, and "containers around containers" are the diagram equivalent of chartjunk.

**Concrete rules:**
- No drop shadows. No gradients. No 3D extrusion. Flat fills only.
- One border per logical container. Don't nest a colored box inside a colored box inside a colored frame unless each layer encodes a distinct concept (e.g., AWS Account → VPC → Subnet).
- Erase redundancy. If a node is labeled "Database" and has a database icon and is colored blue "because databases are blue," drop two of those three encodings.

## 2. Functional encoding (Cairo)

A diagram is functional when its visual encoding matches the underlying logic. If two boxes are the same color, they should mean the same kind of thing.

**Concrete rules:**
- Pick an encoding axis BEFORE drawing. Color = layer/domain. Shape = node type (service vs datastore vs external). Border style = sync vs async.
- Document the legend on the canvas if more than 3 encodings are in use. Otherwise the viewer has to guess.
- Never use color purely decoratively in a diagram that also uses color semantically. Mixing destroys the legend.

## 3. Focus attention (Knaflic)

The viewer's eye should land on the most important element within ~3 seconds. Use contrast (size, color saturation, weight) deliberately and sparingly.

**Concrete rules:**
- **One hero per diagram.** The thing the diagram is *about* gets a larger size, darker color, or saturated accent. Everything else recedes.
- **Gray is your friend.** Use neutral gray (`#64748B` slate-500) for supporting/contextual elements so the colored ones actually pop.
- **Declutter pass before shipping.** Ask "what can I delete?" Delete legends if the diagram is self-evident. Delete arrows that restate adjacency. Delete labels that repeat the title.

## 4. Small multiples (Tufte)

When comparing N variants of the same structure (3 deployment topologies, 4 personas, before/after), repeat the **exact same layout** and vary only the differentiating element. The eye locks onto the difference.

**Concrete rules:**
- Identical bounding box across multiples.
- Identical node positions.
- Identical type sizes.
- Title each multiple with the variant name only. No other titles.

## 5. Hierarchy via size + saturation (not just color)

Color alone doesn't establish hierarchy — saturation does. A muted blue and a saturated blue tell the viewer "background" vs "foreground" without changing hue.

**Concrete rules:**
- Use the 100-tier of any hue for backgrounds/fills.
- Use the 700-tier for borders/text-on-fill.
- Use the 900-tier ONLY for the absolute hero element.
- Never use the 500-tier as a fill — it's the "branding" tier and overpowers everything else.

## 6. Direction has meaning

Implicit time/flow direction must be consistent within a diagram and should match the reader's expectation:
- Left → right: time, process flow, pipeline stages
- Top → bottom: hierarchy, layered architecture, decision trees
- Center outward: dependencies, ecosystem maps

**Concrete rules:**
- Pick one direction per diagram and never violate it.
- "Yes" branches go RIGHT or DOWN-RIGHT (positive convention).
- "No" branches go LEFT or DOWN-LEFT.
- Feedback loops curve OUTSIDE the main flow — never through it.

## 7. Zero crossings

Crossings are bugs. Re-route or re-layout until no two arrows cross. If forced (rare), use a small jump arc at the crossing.

**Concrete rules:**
- If you can't route without crossing, the layout is wrong — redesign.
- Feedback loops route around the outside of intervening nodes.
- Convergence (N→1): merge arrows into a single line near the target, not at the target's edge.
- Fan-out (1→N): single line out of source, branching at a junction point (small dot or just the bend).

## 8. Whitespace is a feature

Margin around the diagram reads as "considered." Packed canvas reads as "dumped."

**Concrete rules:**
- Outer margin ≥ 64px before any export.
- Inter-group gap ≥ 2× intra-group gap. If sibling cards have 24px gaps, group separators have ≥ 64px.
- Resist filling whitespace with decoration. Empty space carries weight.

## 9. Type hierarchy enforced by ratio, not by improvisation

A clean type scale uses 3-5 sizes that are visibly different from each other. Improvising at "18px because 16 looked too small" destroys hierarchy.

**Concrete rules:**
- 36 / 22 / 16 / 13 / 11 (title / section / node-title / body / label). Lock these.
- Never use intermediate sizes "to fit." Either change the size and stick to scale, or shorten the text.

## 10. The diagram should be obvious in 5 seconds

If a viewer can't grasp the structure of the diagram in 5 seconds — what flows where, what's grouped with what, what the hero is — the diagram has failed.

**Concrete test:**
- Show the diagram to someone who hasn't seen it before.
- Ask them to describe what they see.
- If they hesitate, point at the wrong thing, or can't tell which way the flow goes — fix the diagram.

## Sources

- Tufte, *The Visual Display of Quantitative Information* (1983)
- Tufte, *Envisioning Information* (1990)
- Cairo, *The Functional Art* (2012)
- Cairo, *The Truthful Art* (2016)
- Knaflic, *Storytelling with Data* (2015)
