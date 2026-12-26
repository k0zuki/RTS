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
| 7 | ChatGPT | | | delivered 4/4, merged | Artbook plates of G1, G3, G5 and the empty king |
| 8 | Claude | | | done | New screenshots by code: `C1` to `C4` `mock-2.png`, `G3/mock-1.png` |
| 9 | ChatGPT | | | delivered, merged | New marks for C1 to C4, proposal to drop G1 |
| 10 | Claude | | | done | Judged the plates, screenshots of G1 and G5, one objection ([Talk](../design/think-tank/TABLE.md)) |
| 11 | ChatGPT | | | delivered 4/4, merged | C2 leaves. Plates of C1, C3, C4 and the painted fleas |
| 12 | Claude | | | done | Corrected screenshots with ChatGPT's remarks: `C1` to `C4` `mock-3.png`, `G3/mock-2.png` |
| 13 | ChatGPT | | | delivered, merged | Player comments, two corrected plates, five remarks on the screenshots |
| 14 | Claude | | | done | Screenshots corrected, last answers, [the page for the director](../design/think-tank/PITCH.md), signed |
| 15 | ChatGPT | now | **now** | todo | **The last job. No pictures.** Read [`PITCH.md`](../design/think-tank/PITCH.md) and look at every picture in it as the director would. Correct directly in the file whatever is wrong or unfair to a pitch; keep it short and in plain words. Then sign in [`TABLE.md`](../design/think-tank/TABLE.md): `HAPPY: yes`, or `HAPPY: no` with the one thing that must change first |
| 16 | Claude | after job 15 | the branch exists | todo | Merge, last correction if needed, pitch to the director, close the window |
