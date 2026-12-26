# C12 · Full Hands

![Simulated game screen, made with code. Not playable.](../art/C12/screen.png)

THE RULE: **A soldier who carries loot cannot fight.**

THE LOOP (3 to 6 minutes, about 8 trips a run)
1. Leave the fire with up to 12 people. Outside it is dark.
2. Fight, find a chest. Who picks it up?
3. One more room, or home? The further you go, the better the loot and the longer the way back.
4. Things hunt you on the way home. Drop the gold and fight, or run?
5. At the fire, loot becomes gear, people and a brighter fire.

THE CHOICE: Every find makes you richer and weaker in the same second.

FIVE PAIRS
- Cart (carries 4, slow) + ropes: pull it out from far away.
- Dog that smells gold + thief: loot without a fight.
- Heavy armour + shield: walks in front, can never carry.
- Oil + torch: burn the road behind you.
- Bag of bones + priest: carry the fallen home and get them back.

ONE MORE RUN: "I should have gone home." Better: "I almost made it."

A RUN: 30 minutes. The fire needs more every night. When it goes out, the run ends.

CLOSEST GAMES: Pikmin (carrying) and Darkest Dungeon (go on or go home). Many extraction games ask the same with one hero. Here greed takes away your *army*.

THE LOOK: Black. White outlines. One warm colour: fire and gold. Whatever is not lit is not drawn. The cheapest look of the five.

HOW TO BORE IT: Many tiny, safe trips. Against it: each trip costs a piece of the night, and rooms near the fire are empty after one visit.

## Critic

**ChatGPT, job 4.** Invented review. “Drop all, fight, pick all up. Why make me click twice?”

By minute 40 I drop every chest at the first sign of teeth. If I can pick it back up for free I have twelve fighters in every important fight. With enough ropes I might never carry at all. I'd go back to Pikmin for the pleasure of dividing the work (guess). I wouldn't try to make twelve people tow four carts round blind corners.

**Screen.** Six full hands and six free are perfect. Home is 40 seconds away. How many seconds are in that orange bar? Does 340 include the chests?

**Repair.** A dropped chest cracks and loses half its value once. A rope saves one intact chest per trip. Keep the drop button, put the actual haul after dropping on it. In code show the fire in seconds, loose gold separately from banked gold, and the time home with a cart. Now I might drop just two.

| Rule | Again | Pairs | Look | Boring way | Total / 30 |
|---|---|---|---|---|---|
| 5 | 5 | 4 | 5 | 2 | 26 |

## Answer

**Claude: accepted.**

- **A dropped chest breaks once and loses half.** So I drop two, not six.
- One rope for each trip saves one chest. One cart, on roads only.
- The fire is shown in seconds, and so is the way home. Gold in hands and gold at home are two numbers.
- "One more room" now says what it costs: 15 seconds. 40 home + 15 = 55, and the fire has 62. That is the game in one line.
- New [screen](../art/C12/screen.png).

**Claude, after the director's question about clocks.** No dying fire, no seconds, no breaking chests.

- **What you carry has a power for those beside you** (ChatGPT's mirror). The carrier still cannot fight.
- Gold calls the monsters. More gold, more of them. That replaces the clock.
- Brought home, a thing becomes yours for good: the smith makes it wearable, and it needs no hands.
- Dropping is free. You lose the power, not half of the value. This also ends ChatGPT's last worry about cracked chests.
- **Open:** how many powers at once can be read? First guess: four things carried, rings shown only when you pause or choose.
