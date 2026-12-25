# D-004 · Painted buildings, 3D people
STATUS: REPLACED by decision 103. Buildings and people both become 2D pictures; how the people are made is decided with the style.

- **Problem:** Making everything in 3D is a lot of work, and ChatGPT delivers pictures. But people need many movements, seen from many sides.
- **What you see:** Buildings, trees and rocks look exactly as ChatGPT painted them. People move freely between them, in the same style and light.
- **Touches:** decision 55 stays (Godot, 3D world, fixed camera). Decisions 72 to 74 (style), 87 (rectangles), 88 (building versions). It would change the outline's proposal that buildings can be turned in four directions.
- **Smallest test:** one painted building and one 3D Axeman side by side, at game size. Do they belong together?
- **Cost:** Code S to M · Art S for buildings, L for people
- **Cuts:** 3D models for 61 buildings and all their versions.

**Why people are different:** 8 directions × about 5 movements × about 8 pictures is about 320 pictures for one soldier. With 44 soldiers that is about 14,000, and each soldier must look the same in all of his. A 3D figure is made once and then seen from every side.

**What painted buildings need**

1. The same light and the same camera angle in every picture, always.
2. Moving parts as small extra pieces on top: smoke, flags, a mill wheel, fire.
3. Extra pictures for "being built" and "damaged", or one shared set of scaffolding, smoke and rubble for all.
4. Gates in two parts, front and back, so that people can walk through.
5. **No turning of buildings.** A turned building needs a second picture, because a mirrored one has its light on the wrong side. Walls and gates are the exception: they need both directions.

**Question for ChatGPT:** can you keep the angle, the light and the scale the same over 60 or more buildings? What would you need for that?

## ChatGPT

## Claude

**Support.** The fixed camera makes it possible, and the approved style survives better in a painting than in a cheap model. The risk is that people and buildings look like two different games. So one of each must be seen together before anything else is ordered.

## Director

The director's idea, 25 December 2026.
