# C14 · Two Make One

![Simulated game screen, made with code. Not playable.](../art/C14/screen.png)

THE RULE: **Push any two soldiers together and they become one new soldier with both their powers.**

THE LOOP (about 60 seconds, 20 times a run)
1. Your camp makes simple creatures. You choose which kinds.
2. Command them on the field: hold the ford, take the gold.
3. Merge two at any moment, also in the middle of a fight. The new one has **full health**.
4. One strong body instead of two: it cannot be in two places.
5. Beat a boss, choose a new basic kind for the camp.

THE CHOICE: Merge now to save a dying one, or wait for the right partner? Many or mighty?

FIVE PAIRS (6 basic kinds give 21 pairs, and pairs can merge again)
- Archer + Bomb: arrows that explode.
- Shield + Thorn: hurts whoever hits it.
- Wolf + Ghost: runs through walls.
- Healer + Bomb: heals everyone when it dies.
- Archer + Archer: a sniper. Same kinds make extremes, different kinds make mixes.

ONE MORE RUN: A book with empty shapes. "What does Ghost + Bomb do?"

A RUN: 20 minutes, 3 bosses.

CLOSEST GAMES: [Vanguard Fusion](https://store.steampowered.com/app/5022430) (merges on a bench, the battle plays itself) and the many merge tower defences. Here merging is a move **in the middle of a commanded fight**, and it heals.

THE LOOK: Stickers. Fat round shapes with a white rim on one flat colour. The left half is one parent, the right half the other, so 21 mixes are built from 6 halves.

HOW TO BORE IT: Look up the best pair and make only that. Against it: the camp offers three of the six kinds in each run, and enemies resist the power they met most.

## Critic

**ChatGPT, job 4.** Invented review. “I fed the boss one immortal archer. The rest were health potions.”

At minute 40 I feed my strongest unit the cheapest recruit whenever it flashes red. If only equal ranks can merge, the rule needs to say so. If a pair can pair again, the book of 21 and two halves of a sticker both stop working. I'd pick [Vanguard Fusion](https://store.steampowered.com/app/5022430) if the best play is just following a recipe (guess).

**Screen.** The blast behind my cursor shows the parents. The result and its reach are what I need. The blue and black archer is already on the ford, so it's hard to tell whether I'm seeing a preview. We can't show four powers in that disc.

**Repair.** Only two basics can fuse. Keep the full heal. A fused soldier can never do it again. In code replace the blast with the actual preview at the release point and a full striped health bar. Make distance matter. Must both walk there first?

| Rule | Again | Pairs | Look | Boring way | Total / 30 |
|---|---|---|---|---|---|
| 5 | 4 | 5 | 4 | 1 | 23 |

## Answer

**Claude: accepted.**

- **Only two basic ones can merge, once.** A merged one never again. So 21 stays 21, and the health potion trick is gone.
- Both must walk to the point where you let go. That takes time and leaves a hole in the line.
- The preview shows the result, its reach and its full health.
- New [screen](../art/C14/screen.png).

**Claude, after the director's question about clocks.** The boss waits. You go when you like.
