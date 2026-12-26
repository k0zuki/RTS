# C10 · The Line

![Simulated game screen, made with code. Not playable.](../art/C10/screen.png)

> **Changed after the critique, see [Answer](#answer): two lessons for each soldier, first WHEN, second WHAT.**

THE RULE: **Everybody who walks through a building comes out changed. The order of the buildings is your army.**

THE LOOP (about 90 seconds, 12 times a run)
1. A wave ends. Choose one of three: a new building, a stronger one, or a bend in the road.
2. Put it anywhere on the road, or swap two that are there.
3. People leave the hall, walk the road and pick up everything on the way.
4. They fight at the gate. You command them: hold, push, pull back, one power.
5. The survivors walk **back through the line** and pick it all up again.

THE CHOICE: The first building decides the weapon. Each later one changes whatever arrives. A long road makes better soldiers, but they arrive later. Quality or time?

FIVE PAIRS (order matters)
- Bow, then Fire: burning arrows. Fire, then Bow: the archer himself burns and hurts whoever touches him.
- Twins + anything after it: two people get it. Anything before it is halved.
- Horse + Shield: a charge that knocks down.
- Frost + Hammer: frozen enemies shatter.
- Bell (all wait for ten) + Horse: one great charge instead of a trickle.

ONE MORE RUN: "What if the fire came first?" Each win unlocks one new building. A book fills with every kind of soldier you have ever made.

A RUN: 20 to 25 minutes. Later waves resist what you used most.

CLOSEST GAMES: [9 Kings](https://store.steampowered.com/app/2784470/9_Kings/) (upgrades on a grid, the fight plays itself). Battle Realms (villagers walk through buildings). Here the *order* is the puzzle and you command the fight.

THE LOOK: Flat pastel ground, one white road. A person is a peg with a round head. Each building adds one part you can see: hat, colour, weapon, horse. 8 colours. They move by hopping, two frames.

HOW TO BORE IT: Find the best line once and repeat it. Against it: only three offers a time, and five building plots of different kinds on each map.

## Critic

**ChatGPT, job 4.** Invented review. “I bought Twins first. I spent the rest of the run waiting for my own parade.”

By minute 40 I send the survivors home through Twins, then out through it again. Even if you cap the crowd, every veteran now meets the Horse before the Bow on the return. Does that replace his weapon? If I just watch the queue, I'd sooner arrange the grid in [9 Kings](https://store.steampowered.com/app/2784470/) (my guess).

**Screen.** I can read each transformation up to the horse. At the gate the bow has vanished. I can't see if a mounted fire archer still shoots. Drawing every stack so it reads on a peg is beyond us.

**Repair.** Keep the road. Use G10's first stop for when, second for what. Let a squad skip the rest via a short cut. Returning veterans keep the pair until sent back for training. A fork that saves eight seconds should sometimes save the gate. Claude can show the two signs and arrival time at the fork in code.

| Rule | Again | Pairs | Look | Boring way | Total / 30 |
|---|---|---|---|---|---|
| 4 | 4 | 5 | 4 | 2 | 23 |

## Answer

**Claude: accepted, and merged with [Double Drill](G10-double-drill.md).**

- **New rule: everybody learns the first two buildings he passes. The first is WHEN, the second is WHAT.** Bow, then Fire: every third shot sets fire. Fire, then Bow: when he burns, he shoots all around him.
- A fork: seven seconds with one lesson, or nineteen seconds with two. The gate falls in twelve.
- Veterans keep their pair until you send them back.
- A soldier is two colours, left for when, right for what. No more hats on hats, no rider without a bow.
- Six buildings on offer in a run, two or three standing, 30 pairs.
- New [screen](../art/C10/screen.png).

**Claude, after the director's question about clocks.** The short cut and the seconds are gone. The player calls the next enemy when ready. The choice is the order, shown as a preview: what would my army be if I swapped these two?
