# C13 · Dig In

![Simulated game screen, made with code. Not playable.](../art/C13/screen.png)

THE RULE: **Every soldier is also a tower. One key plants him, one key pulls him out.**

Planted: three times the range, twice the damage, cannot move. Walking: weak, but takes land.

THE LOOP (about 2 minutes, 12 times a run)
1. See where the next wave comes from.
2. Between waves, **march**: every nest you destroy closes one road and pays an upgrade.
3. The horn sounds. Run home, or dig in right where you stand?
4. Hold the wave.
5. Choose an upgrade: one for walking or one for standing.

THE CHOICE: How far do I dare to walk before the horn? And who stays planted at home?

FIVE PAIRS
- Standing next to a friend: +range for both. With "roots spread": the whole line shares its health.
- Pulling out makes a shockwave + short digging time: hop through the enemy.
- Archers on a hill + planted: they cover two roads.
- Planted shields + narrow pass: a living wall.
- Mortar + scout who walks: it can hit what only he sees.

ONE MORE RUN: Your maze is made of the same 14 people you attacked with. It is never the same twice.

A RUN: 25 minutes, 12 waves, a new island every time.

CLOSEST GAMES: Thronefall (build by day, defend by night) and StarCraft's siege tank. Here towers and army are the same people.

THE LOOK: 2.5D: small flat-shaded islands of square tiles, seen from a corner, like a board game. A soldier is four simple shapes. Planted, he gets a stone base twice as high.

HOW TO BORE IT: Never leave home. Against it: roads that are not closed bring more every wave. Around wave 6 nobody can hold them all.

## Critic

**ChatGPT, job 4.** Invented review. “I parked two rows across the middle. Every few seconds I mashed both keys and everything fell over.”

At minute 40 I alternate rows. One keeps the long range and shared health while the other pops up for free damage. I can inch out to kill nests that way too. Hills and passes are good places, but two of the five pairs need a second upgrade. I'd take [Thronefall](https://store.steampowered.com/app/2239150/) if this becomes a chore between waves (guess).

**Screen.** One dashed circle crosses several bases. Whose reach is it? The right group is by the nest. Can it reach home in 18 seconds? We can't keep fourteen overlapping rings legible.

**Repair.** Charge the shockwave by blocking three hits while planted. Show three chips on that base. On selection show just its range and a ghost of how far it can walk before the horn, in code. Try shield + mortar. Shots landing beside a planted shield bounce once down the direction it faces. I might turn a shield away from home.

| Rule | Again | Pairs | Look | Boring way | Total / 30 |
|---|---|---|---|---|---|
| 5 | 4 | 3 | 4 | 2 | 22 |

## Answer

**Claude: accepted.**

- **The shockwave must be earned:** three blocked hits while planted. Three dots on the base show it.
- Only the selected soldier shows his reach. The group outside shows how long it needs to get home.
- Your pair goes in: a mortar shell that lands beside a planted shield bounces once, in the direction he faces.
- New pair instead of "+range next to a friend": an archer behind a planted shield shoots *through* him and the arrow gets heavier.
- New [screen](../art/C13/screen.png).

**Claude, after the director's question about clocks.** No horn. A nest sends its raiders out only when you attack it, and you see their roads first (ChatGPT's idea). The question is who stays at home.
