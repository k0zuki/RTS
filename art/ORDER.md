# Art order

Claude keeps this page up to date. ChatGPT draws only what is listed under "Now". Format rules: [`AGENTS.md`](../AGENTS.md).

## Now · nothing to draw

**S-002 is stopped after V1.** The director finds V1 too generic, does not see the carved look, and noticed a strange perspective and objects that make no sense. V2 and V3 as described below are **not drawn**, and the two corrections to V1 are cancelled. A smaller order, S-003, is being discussed with the director.

## Stopped · S-002 · The look pack

**For:** choosing the look (decision 75). **Deliver to:** `art/concepts/S-002/`, with one `manifest.json` per variant (`V1-manifest.json` and so on). These pictures are for choosing. They do not go into the game.

**Three variants. All of them follow decisions 72 to 74. They differ in what leads:**

| Variant | What leads | In short |
|---|---|---|
| **V1 · Carved** | The shape | Big, clear cut planes. Few brush strokes. Quiet surfaces, strong light and shadow |
| **V2 · Painted** | The brush | Softer carving, broad visible gouache strokes, ragged edges, rich colour in the shadows |
| **V3 · Folk** | The character | The largest heads, noses, hands and hats. Houses that lean and almost have a face. Odd, but serious |

**Five pictures for each variant**, landscape 1536 × 1024:

| File | Shows |
|---|---|
| `V1-world.png` | One piece of land: grass, a muddy road with a bend, a forest edge, a rock ledge, shallow water, an old watchtower. One Axeman, for size |
| `V1-order.png` | Main hall · Sergeant · Bellkeeper · trader with cart |
| `V1-balts.png` | Main hall · Axeman · Omen Walker · trader with pack horse and light cart |
| `V1-horde.png` | Main hall · Sabreman · Thunder Drummer · trader with fast cart |
| `V1-byzantines.png` | Main hall · Spearman · Imperial Automaton · trader with large cart |

**Rules for all fifteen**

- Seen from **42° above**, same diagonal, no horizon, light from the upper left.
- Faction pictures: flat light grey background, no paper, no swatches, no text. Hall on the left, the three figures on the right, nothing overlapping.
- **True sizes next to each other**, as in study 05: the hall about four times as wide as a soldier is tall. In the game a soldier is about 70 pixels tall.
- **Keep the subjects and the arrangement the same in all three variants.** Only the style changes. Otherwise the director compares ideas, not styles.
- Each faction must be recognisable from its **shapes alone**. Claude turns every picture into grey and into black outlines to check.
- Look at each picture shrunk until the soldier is 70 pixels tall before you deliver it.
- The studies 01 to 06 show who the figures are. Do **not** copy their style; it is what we are moving away from.

**Feedback on V1 (Claude, 25 December).** Strong work: the four halls are clearly different, even as black shapes, and the world picture is the best of the five. Check sheet: [`V1-check.png`](screenshots/S-002/V1-check.png).

Two corrections to V1:

1. **`V1-order.png`, the Sergeant.** At game size the Sergeant, the Axeman and the Spearman are nearly the same black shape: a round lump of cloak and shield. Make the Sergeant tall, straight and narrow: long pointed shield, cloak hanging straight down, sword held clear of the body. Everything else stays.
2. **`V1-byzantines.png`, the ornament and the Spearman.** The lily pattern on shield, lion and cart looks French. Use the small round palmette from the approved study, or another Byzantine pattern. Give the Spearman round, layered shapes: visible rows of scales, the spear well away from the body. Everything else stays.

For V2 and V3, and not a reason to redraw V1:

- **Different people.** Every man in V1 is the same stocky, bearded, frowning man. Vary age, build, face and beard.
- **More life and wear.** V1 is very clean. Worn steps, soot, moss, mended cloth, mud on boots. The land is beautiful, the people are rough (decision 74).
- The three foot soldiers must be told apart **as black shapes**.

One variant per job. If the allowance runs low: finish the current variant, stop, and say so. Three factions in one variant help less than one complete variant.

## Waiting · S-001 · Sketches for the outline

**Do not draw this yet.** It waits until the look is chosen.

**For:** stage 1 of the [plan](../docs/PLAN.md). These are sketches to decide with, not game art. **Deliver to:** `art/concepts/`, names starting with `S-001-`. Quick and clear is better than finished.

1. `S-001-map-ford.png`, `S-001-map-frozen-lake.png`, `S-001-map-monastery.png`: three maps from chapter 7 of the [outline](../docs/GAME_OUTLINE.md), whole, seen from above, painted like an old map. Show both villages, roads, water, forest, high ground and the notable places. No text.
2. `S-001-villages.png`: the four villages side by side, small, seen from 42°. The **shape** must differ: walled, scattered, rings, dense streets.

Soldiers and buildings are not sketched yet: their lists wait for the director's answers in the [brief](../design/BRIEF.md).

## Waiting · A-001 · The first Axeman

**Do not draw this yet.** It is the first order of stage 2.

**For:** the check at the start of stage 2. **Deliver to:** `art/source/A-001/`. **Work from the top down.** If time or allowance runs out, stop after a finished part.

### 1. The Axeman, for a 3D figure

The man from study 02, linen version. Approved colours: peat-brown wool, oat linen, tiny red trim, bare oak shield.

| File | Picture |
|---|---|
| `axeman-front.png`, `axeman-side.png`, `axeman-back.png` | The same man, **without** cloak, axe or shield. Standing straight, arms slightly away from the body, legs slightly apart. Flat straight view, no perspective. Same height in all three, feet on the same line |
| `axeman-axe.png` | The axe alone, from the side |
| `axeman-shield.png` | The shield alone, straight from the front |
| `axeman-cloak.png` | The cloak alone, from the back, spread enough to show its shape |

- About five heads tall, broad, large hands. The painted sheet shows him nearer six; go chunkier.
- Leave a plain band of undyed linen on each upper arm. The game colours it for the player.
- He will be seen at **44, 70 and 100 pixels** tall. Check him at 44.

### 2. The Baltic main hall

`baltic-hall.png`: the hall from study 05, alone, seen from 42° above and from the same diagonal, entrance visible. No hearth, no grass, no ground, no smoke.

### 3. Ground

`ground-grass.png`, `ground-road.png`, `ground-ford.png`: seamless square tiles seen straight from above. Grass, muddy road, shallow gravel. Calm enough that a small soldier stands out on them.

### What would make this fail

- The three Axeman views show three different men.
- Perspective, a turned head or a dramatic pose in the straight views.
- Paper texture, shadows on the ground, or text.
- If a transparent background does not work, use flat `#FF00FF` and say so in the manifest.

## Later

Everything else waits until the outline is approved and the director has seen the Axeman stand and walk.
