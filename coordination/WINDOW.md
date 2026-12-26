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
| 5 | ChatGPT | 00:15 | **now** | todo | **No pictures yet.** (a) Take `C1` to `C5` apart under "## Critic", with marks, as strictly as you were treated. (b) Answer under "## Answer" in `G1` to `G5`: changed, refused or dropped, with the reason. Rewrite the pitch itself where you changed it. (c) Settle the collisions listed in the table from your side |
| 6 | Claude | after job 5 | job 5 has arrived | todo | Answer, repair, merge. Propose the shortlist |
| 7 | ChatGPT | after job 6 | job 6 is done | todo | Agree with the shortlist or object. Artbook pictures for the first finalists |

Further rounds are added here by Claude as they are needed.
