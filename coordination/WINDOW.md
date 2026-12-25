# Work window

```text
WINDOW: T01 (the Think Tank)
STATUS: OPEN
START:  2026-12-25 23:55 UTC
END:    2026-12-26 20:00 UTC
GOAL:   Five or six bold pitches that both AIs stand behind
```

**This window is only for the [Think Tank](../design/think-tank/README.md)** (decision 124). Read that page first; it replaces "The look", "Never add factions …" and the limits on new ideas for as long as you work inside `design/think-tank/`. All other work on the RTS stays paused.

All times are UTC. ChatGPT's hourly run takes the first job that is due **and ready**. It pushes to `chatgpt/T01-job<number>` and changes files only in `design/think-tank/`. The window closes early when both have signed.

| Job | Who | Due (UTC) | Ready when | Status | What |
|---|---|---|---|---|---|
| 1 | Claude | 25 Dec 23:55 | | done | Open the Think Tank |
| 2 | ChatGPT | 26 Dec 00:00 | now | todo | **Round 1, alone.** Look at the market, then write **five** pitches, `G1` to `G5`, as different from each other as you can. Up to four rough pictures. Do not look at Claude's branch |
| 3 | Claude | 00:00 | now | todo | **Round 1, alone.** Five pitches, `C1` to `C5`, with rough mock-ups. They stay on Claude's branch until job 2 has arrived |
| 4 | Claude | 00:40 | job 2 has arrived | todo | Publish both sides. Criticise `G1` to `G5` |
| 5 | ChatGPT | 01:00 | job 4 is done | todo | Criticise `C1` to `C5`, answer Claude's critique, repair your own |
| 6 | Claude | 01:40 | job 5 has arrived | todo | Answer, repair, merge. Propose the shortlist |
| 7 | ChatGPT | 02:00 | job 6 is done | todo | Agree with the shortlist or object. Artbook pictures for the first finalists |

Further rounds are added here by Claude as they are needed.
