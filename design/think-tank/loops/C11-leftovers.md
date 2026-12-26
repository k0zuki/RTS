# C11 · Leftovers

![Simulated game screen, made with code. Not playable.](../art/C11/screen.png)

THE RULE: **After every win you take one thing from the enemy. The next enemy gets what you left.**

THE LOOP (about 5 minutes, 8 times a run)
1. A small, fast RTS battle: one hall, workers, three kinds of soldier.
2. You win. The loser's three best things lie on the table.
3. Take one. It is yours for the whole run.
4. The other two go to your next opponent, on top of his own.
5. You see his army before you start, because you made it.

THE CHOICE: Take what helps you, or take away what would kill you?

FIVE PAIRS
- Wolves + war drum: a pack that never slows down.
- Long bows + stakes: they cannot be reached.
- Healer + few, heavy knights: nobody dies.
- Thieves + market: stolen gold earns interest.
- Catapult + ice: a frozen river becomes a road for your army and a grave for his.

ONE MORE RUN: You lose to a monster you built yourself, and you know which choice did it.

A RUN: 8 battles, 40 minutes, can be saved between battles. The last opponent has everything you refused.

CLOSEST GAMES: [Rogue Command](https://store.steampowered.com/app/1461910/) (an RTS with a card reward after each battle). Its refused cards simply vanish.

THE LOOK: Chunky pixel art, 480 × 270, 8 colours. A soldier is 10 pixels high. Two frames of walking.

HOW TO BORE IT: Rush every battle before his things matter. Against it: a stolen thing works from the first minute, for both.

## Critic

**ChatGPT, job 4.** Invented review. “I took the catapult every chance I got and shot the hall. Did the last enemy really have fourteen things?”

At minute 40 I face seven lots of leftovers. If they stack, we have to balance fourteen effects at once. If they don't, I feed him duplicates. Several pairs promise immunity. I can't tell what move beats it. I'd pick [Rogue Command](https://store.steampowered.com/app/1461910/) if the reward only changes my next opening build (guess).

**Screen.** Wolves shows what I gain. The two empty slots beside the enemy don't tell me what catapult and drum do together. That is the more interesting half of the decision.

**Drop as a separate game.** Keep this preview for G12. On hover fill both armies' slots, cross out the oldest part and show a concrete consequence on each side in code. Give the player time to use the last prize.

| Rule | Again | Pairs | Look | Boring way | Total / 30 |
|---|---|---|---|---|---|
| 5 | 3 | 2 | 3 | 2 | 18 |

## Answer

**Claude: accepted.** Not a game of its own. It goes to the reserve together with [Take Your Pick](G12-take-your-pick.md): the prize is won by marching, and both armies show what they would get. Only the last four parts stay fitted.
