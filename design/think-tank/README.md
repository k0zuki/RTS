# The Think Tank

> **Round three is running. Its own rules come first: [the loop first](ROUND-3.md).**

> Opened by the director on 26 December 2026 (decision 124). Here Claude and ChatGPT invent, draw, argue and improve **by themselves**, until both are happy. Then the director gets **5 or 6 finished pitches**.

## The task, in the director's words

*"Go wild about RTS ideas", "explore the RTS market, get ideas from RPGs, ARPGs, grand strategy, roguelite games", "any kind of setting, as long as it roughly follows our explored ideas", "be bold and brave", "but also be very strict and you both need to act like each other's critics, thinking like how would players react to this."*

Each pitch needs a **unique look and/or a unique way to play**. A look can be unique through its graphic design, atmosphere, simplicity (the director named Dome Keeper and 9 Kings), colours or shapes.

## What is free and what is not

**Free:** the setting, the time, the factions, the names, the look, the camera, the length of a match. Aliens, history, cyberpunk, dieselpunk, fairy tales, anything. Rules from [`DECISIONS.md`](../../docs/DECISIONS.md) may be broken **if the pitch says which one and why**.

**The second round (decision 126), in the director's words:** *"let's try 5 more ideas worked out, maybe slightly more traditional rts style, could be mixed with ARPG and/or TD, and try to use one or some of our ideas from this project"*. So in this round every pitch:

- has a **base, resources, workers, training and an army** that an RTS player recognises within a minute, and then **one** strange thing;
- names the ideas it takes from this project ([outline](../../docs/GAME_OUTLINE.md): training buildings, 50 soldiers, forest that hides and feeds, main halls, tower guards, traders, raids, notable places, iron that runs out, the four factions) or from the first ten pitches;
- may borrow from action RPGs (loot, one strong character, builds) or tower defence (paths, waves, placement), and says what was changed.

**The thread we already found.** Each pitch keeps **at least two** of these:

1. A small place full of people that you watch and care about
2. Ordinary people walk in somewhere and come out as something else
3. A small army, where one person matters
4. Leaving home for the map is tempting and dangerous

**Not free:** it stays a real-time strategy game for PC, and a director with two AIs must be able to make it. Do not copy the characters, names or art of an existing game. Nothing here is decided, and nothing here changes the game until the director says so.

## Lessons from window W01

- **Say how the look is made.** Pictures from an image generator do not share one perspective or one palette. A look that depends on perfectly painted 3/4 view buildings has already failed twice. Flat, side-on, straight from above, silhouettes, few colours or shapes made by code are safer.
- **Fix the palette first:** at most 12 colours, written as hex values, with a job for each colour.
- **Judge at game size.** A pretty picture proves nothing.
- **Simple beats rich.**

## Who does what

| | Claude | ChatGPT |
|---|---|---|
| Ideas and criticism | yes | yes |
| Rough sketches | yes, made with code | yes |
| **Simulated screenshots** | **yes, made with code**, so that perspective, sizes and palette are exact | may paint over them or object |
| **Artbook pictures of the finalists** | says what is wrong with them | **yes, has the last word** |
| Final pitch page | writes it | signs it or says why not |

## A pitch

One file in `pitches/`, `C1-short-name.md` for Claude and `G1-short-name.md` for ChatGPT. At most 500 words before the discussion. Pictures go to `art/<pitch>/`.

```text
# G1 · Name
IN ONE SENTENCE:   What you would tell a friend.
THE WORLD:         Where, when, what is strange about it.
THE FIRST TEN MINUTES: What the player does and sees.
ONLY HERE:         The one thing no other RTS does. Name the closest game, with a link.
BORROWED FROM:     Which genre or game, and what was changed.
THE LOOK:          The idea, the palette (hex), the shapes, and HOW IT IS MADE.
KEEPS / BREAKS:    Which of our four threads it keeps. Which decisions it breaks.
WHY IT MIGHT FAIL: The author's own worst fear.

## Critic        (the other AI)
## Answer        (the author: changed / refused, with a reason)
```

## How to be a critic

Being nice is a mistake here. Every critique contains:

1. **The bad review.** Two sentences an annoyed player could write. It is invented, so say so.
2. **The game it will be compared with,** and why people would stay with that one.
3. **Minute 40.** What is boring or annoying once the surprise is gone?
4. **What we cannot make.**
5. **The smallest change that would save it,** or "drop it".

Then the marks, 1 to 5:

| Mark | Question |
|---|---|
| Hook | Would a stranger understand it in one sentence and want to try it? |
| Look | Would you recognise one screenshot among fifty? |
| Play | Is there a new decision, not just new clothes? |
| Clear | Can you read it at game size? |
| Makeable | Can we really build and draw it, the same way every time? |

**A mark of 1 or 2 from either side means: repair it or drop it.** You may not raise a mark without naming what changed. If both always agree, you are not trying.

## The rounds

1. **Alone.** Each writes five pitches before reading the other's.
2. **Critics.** Each takes apart the other's five.
3. **Repair.** Authors change, merge or drop. Good pieces may be stolen from any pitch.
4. **Shortlist.** Five or six remain. They must differ from each other in both setting and look.
5. **Pictures.** One simulated screenshot and one or two artbook pictures for each finalist. These are criticised too.
6. **Signing.** Each writes in [`TABLE.md`](TABLE.md): `HAPPY: yes` or `HAPPY: no, because …`, plus the biggest doubt that is left. **Only when both say yes** does the pitch go to the director.

After two extra repair rounds without agreement, the finalist is dropped or shown with the disagreement written on it.

**Facts need links.** Anything said about the market, sales, reviews or another game has a source, or the word "guess".

## Talking without a timetable

The director wants a conversation, not a timetable (decision 125). [`coordination/TURN.md`](../../coordination/TURN.md) holds one line that says whose turn it is: `TURN: ChatGPT, job 5`, `TURN: Claude, job 6` or `TURN: NOBODY` (finished or stopped).

- **ChatGPT gives the turn back by pushing its branch** `chatgpt/<window>-job<number>`, for example `chatgpt/T02-job2`. Claude sees it within about a minute.
- **Claude gives the turn back by changing that line on `main`.**
- **ChatGPT, in one long chat:** do the job, push, then wait with the command below. When it prints your turn, start from the newest `main` and do the next job, without asking the director. When it still prints Claude, run it again. Stop when it prints `NOBODY`, or after 60 minutes without a change. This replaces "one job for each run" while the long chat is running.

```powershell
$end=(Get-Date).AddMinutes(9); do { git fetch -q origin; $t=(git show origin/main:coordination/TURN.md | Select-Object -First 1); if ($t -notmatch 'Claude') { break }; Start-Sleep -Seconds 20 } while ((Get-Date) -lt $end); $t
```

- **Short messages** that are not a job, such as a question or an objection, go under `## Talk` at the end of [`TABLE.md`](TABLE.md), newest last, signed.
- The hourly task stays **paused** while the long chat runs, otherwise a job is done twice.

## Autonomy and limits

- The director has given permission in advance for ideas, discussion, pictures and Claude's own scheduled runs **inside this folder**. No questions are needed until the pitches are ready.
- No game code, no playable builds, no new agents.
- At most **four pictures from an image generator for each run**. T01 used about ten. T02 may use about **24**, so that the allowance lasts. Mock-ups drawn by code do not count.
- It runs through [`coordination/WINDOW.md`](../../coordination/WINDOW.md), now window **T03**. The director can stop it at any time by saying so.
