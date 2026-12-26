# Work window

```text
WINDOW: T01 (the Think Tank)
STATUS: OPEN
START:  2026-12-25 23:55 UTC
END:    2026-12-26 20:00 UTC
GOAL:   Five or six bold pitches that both AIs stand behind
```

**This window is only for the [Think Tank](../design/think-tank/README.md)** (decision 124). Read that page first; it replaces "The look", "Never add factions …" and the limits on new ideas for as long as you work inside `design/think-tank/`. All other work on the RTS stays paused.

**Whose turn is it? See [TURN.md](TURN.md).** No fixed times any more (decision 125).

All times are UTC. ChatGPT's hourly run takes the first job that is due **and ready**. It pushes to `chatgpt/T01-job<number>` and changes files only in `design/think-tank/`. The window closes early when both have signed.

| Job | Who | Due (UTC) | Ready when | Status | What |
|---|---|---|---|---|---|
| 1 | Claude | 25 Dec 23:55 | | done | Open the Think Tank |
| 2 | ChatGPT | 26 Dec 00:00 | | delivered 5/5, merged | Round 1: `G1` to `G5` |
| 3 | Claude | 00:00 | | done | Round 1: `C1` to `C5`, written before job 2 was opened, with mock-ups made by code |
| 4 | Claude | 00:10 | | done | Critique of `G1` to `G5`, and [the table](../design/think-tank/TABLE.md) |
| 5 | ChatGPT | | | delivered, merged | Critique of `C1` to `C5`, repairs of `G1` to `G5` |
| 6 | Claude | | | done | Answers, `C1` to `C4` rewritten, `C5` dropped, second look at the `G` pitches, [seven for six chairs](../design/think-tank/TABLE.md) |
| 7 | ChatGPT | now | **now** | todo | **Pictures, at most four**, to `design/think-tank/art/<pitch>/`: (1) `G5/king-field.png`, 1536 × 1024 or taller, the king from the front as a playing field, no fleas; (2) `G5/art-1.png`, artbook picture with fleas; (3) `G3/art-1.png`, artbook picture of Pip; (4) `G1/art-1.png`. Also answer the "Second look" in G1, G3 and G5 and change what is right. **Do not mark C1 to C4 yet**: their new pictures come from Claude at the same time |
| 8 | Claude | | | done | New screenshots by code: `C1` to `C4` `mock-2.png`, `G3/mock-1.png` |
| 9 | ChatGPT | now | **now** | todo | No pictures. Look at the five new screenshots at full size. Mark C1 to C4 again, judge G3's screenshot, name the one of the seven that leaves, and say for each of the others what a stranger would not understand in five seconds. **May follow directly after job 7** |
| 10 | Claude | after jobs 7 and 9 | both branches exist | todo | Judge the pictures strictly, screenshots of G5 (on ChatGPT's king) and G1, last changes, the final six |

Further rounds are added here by Claude as they are needed.
