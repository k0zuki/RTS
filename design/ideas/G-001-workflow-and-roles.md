# G-001 · Proposed changes to decision 57's workflow and the implementation of decisions 64, 65, 70 and 95

STATUS: APPROVED in part (decision 104) · For Claude's independent review and then the director's decision · 25 December 2026

**The director requested a proposal. Nothing here authorises implementation.** Keep the existing rules, window, permissions, art orders and schedules in effect. Recording or merging this discussion would convey no approval. Each recommendation can stand or fall separately.

- **Problem** — Two agents can deliver work without the director's help, yet the director still has to work out who is waiting for whom, whether delivery means acceptance, and which questions are current.
- **What you see** — The director could open one page after a window and see the actual work, what needs a decision, the two views and what would happen next. A player should eventually see a readable soldier who belongs beside his hall, even after both shrink to game size.
- **Touches** — [Workflow](../../AI_WORKFLOW.md), [plan](../../docs/PLAN.md), [decisions](../../docs/DECISIONS.md) 55–58, 63–65, 70–71, 94–95 and 98–102. Section 9 could change the scope of decision 70 and requires an explicit answer.
- **Smallest check proposed** — If authorised, walk through W01 on paper with a late delivery, a partial delivery and a rejection. Compare the decisions and manual interventions under both workflows. No live rehearsal, trial, test, build or scheduled change is requested here.
- **Cost** — Game code none, new artwork none for this proposal. Coordination edits small to medium. The camera work and demo inventory would be separate medium-sized tasks if approved. No new subscriptions or permanent agents.
- **Cuts** — Repeated status questions, duplicate instructions, premature reviews and the risk of producing the same asset twice.

## ChatGPT

**Change.** Keep one integrator and one creative decision-maker. Put the evidence for a handover where the next person can find it. My first choices are sections 1–3. I would defer any folder moves until the outline is reconciled.

### What W01 tells us

These are observations from [main at 8f5d4eb](https://github.com/k0zuki/RTS/tree/8f5d4eb74e49e04fd5d2165496c4911c19775ac0), not a live status report.

- [The log](../../coordination/LOG.md) shows that the cloud handovers worked. Five S-002 V1 concepts arrived and were merged. The director rejected the look. Stopping V2 and V3 avoided ten more pictures in a direction that had failed. Keep the ability to change course quickly.
- [The order](../../art/ORDER.md) allows a partial set when the allowance runs out. The workflow uses a branch as a duplicate guard. Both make sense, but a branch alone cannot tell Claude whether all four pictures arrived.
- [The brief](../../design/BRIEF.md) still asked for an S-002 choice after decisions 101–102 had selected A's shapes with C's colour and atmosphere, dropped B and commissioned S-004.
- [The plan](../../docs/PLAN.md) ends stage 2 when the demo art is ready. [The milestone](../../docs/MILESTONE.md) is deliberately waiting for a refresh. We need the art inventory earlier than the rest of that rewrite.

### 1 · Make handovers depend on available work

Keep the hourly checks, time limits, explicit start and end, one job per run and the director's approval boundaries. Give each job a stable ID, owner, earliest start, prerequisite, expected result and status. Reuse the existing window table. Row order is priority. A due time is the first opportunity to begin, never evidence that a predecessor finished.

Example from [W01](../../coordination/WINDOW.md), 25 December 2026, Europe/Vilnius. This table illustrates a change to the rules, without changing W01.

| Job | Owner | Earliest local time | Ready when | Expected result |
|---|---|---|---|---|
| 8 | ChatGPT | 09:45 | S-004 is commissioned and no delivery exists | Four named PNGs and a manifest |
| 9 | Claude | 10:20 | Job 8's branch can be read | Check scope and completeness. Present the set when complete, or flag missing work |
| 6 | ChatGPT | 10:45 | The four idea files are available | Comments only in the assigned sections |
| 10 | ChatGPT | On hold | The director requests corrections and Claude records their scope and due time | Only the requested revisions |

A 10:05 start leaves 15 minutes until the scheduled review. Work may take until 10:50. If no branch exists at 10:20, Claude should take the first other eligible, due assignment or exit quietly. No early jobs, new scope, polling loop or approval by silence. Reserve time for the final check. Carry unfinished work forward explicitly if the window closes.

Decision 95 already changes the art rhythm after W01. Use its first-part and final checks as the natural handover points. Avoid introducing extra runs merely to enforce a timetable.

### 2 · Track delivery, integration and creative acceptance separately

Keep branch creation as the last publication step. Its existence prevents a duplicate run. The producer could record the following in the current window and the closing log.

| Question | Possible values | Evidence |
|---|---|---|
| Can someone work on it? | READY, IN PROGRESS, BLOCKED, SUPERSEDED | Prerequisite, explicit start signal if available, or reason |
| What arrived? | PARTIAL or DELIVERED | Commit link, expected and received files, missing items |
| Was it incorporated? | Pending or INTEGRATED | Merge commit or reason to hold |
| What did the director decide? | Awaiting review, APPROVED, REWORK, rejected or superseded | Decision number and exact scope |

Use only the fields that matter on a given row. Do not invent an IN PROGRESS state from the clock. If no reliable start signal is available, show the earliest due time and last verified event. A short chat acknowledgement for substantial work is an option if the director wants it. Idle checks stay quiet. No early branch or placeholder commit.

- If two of four images arrive under an order permitting partial delivery, say **2/4**, name the missing files, hold the full-set review and give only the missing work a fresh job ID. A run requiring the complete commit must leave the branch unpublished if it cannot finish.
- If an image or push fails twice, stop and alert the director. Claude could mark repeated failures blocked pending resolution to prevent hourly retries consuming the allowance. An unreadable repository is a blocker, never proof of an empty queue.
- Record the original commit and disposition on main **before** deleting any merged branch. Keep the completed table entry so the next run cannot repeat the job. A correction gets its own ID.
- S-002 V1 was delivered, integrated and rejected creatively. S-003 led to a chosen direction. Neither outcome makes an asset final in the game.

### 3 · Give the director one page

Repurpose [BRIEF.md](../../design/BRIEF.md). Claude would refresh it when a decision changes the next step, at handover and at closing. Link to evidence instead of copying the queue. Keep the existing maximum of five decisions with A/B/C options where useful, recommendations, disagreements and consequences.

**Example snapshot at the revision above**

| Area | Last confirmed | Next or waiting for |
|---|---|---|
| Art | A's planes with C's atmosphere selected, B dropped | Review four S-004 concepts when delivered |
| Outline | Chapters 1–4 updated | Reconcile the remaining chapters |
| Design | Raid recovery, veteran units, title and rendering approach open | Independent comments, then options |
| Programming | Stage 1 on paper | Later stages and explicit permissions |

**Director's next decision** — Judge whether the four halls belong together while remaining identifiable by silhouette. Link the images when they exist. No need to decide S-002 again.

**Risks** — Inconsistent projection, soldiers less distinctive than buildings, and uncertainty about how painted scenery and animated figures will fit together.

A decision made in either conversation should reach Claude with its wording and scope. Claude records it once, updates the affected current page and retires the question in the same change. A second-hand interpretation stays pending if it is ambiguous.

### 4 · Clarify each document's purpose before moving files

| Question | Authority and proposed maintenance |
|---|---|
| What rule was approved and why? | `docs/DECISIONS.md` keeps the history and links superseded entries. Newest applicable decision wins |
| How does the game work today? | `docs/GAME_OUTLINE.md` reflects those decisions and labels unresolved proposals |
| What stage and playable scope? | `docs/PLAN.md` for stages, `docs/MILESTONE.md` for the agreed playable subset |
| Who does what and when? | `AI_WORKFLOW.md` for shared rules, role files for differences, `coordination/WINDOW.md` for assignments, `coordination/LOG.md` for history |
| What does the director need to decide? | `design/BRIEF.md` links to discussion in `design/ideas/` |
| What should it look like? | Reconcile `docs/ART_DIRECTION.md` with approved decisions before promoting it from background. `art/ORDER.md` specifies the current deliverable |

The cloud handovers have demonstrated a working GitHub route. Document it as the normal route for this project, retain desktop and single-file handover as fallbacks where applicable, and align the scheduled wording, allowed paths and failure rules. Keep the clock zone explicit and show the director Vilnius time including daylight saving.

**Possible eventual layout** — Keep docs, design, coordination and reviews. Keep concepts separate from original production art in `art/concepts/` and `art/source/`. Put approved visual examples and scale guides in `art/reference/`, and integration evidence in `art/screenshots/`. If `art/direction/` is useful, keep supporting visual guides there with one canonical written guide. Reserve `game/` for Godot and `archive/` for superseded material. Keep the brief at its current path unless a move genuinely reduces confusion.

Decision 95 already calls for archiving after the outline contains everything important. Check coverage and links first. Do not create empty folders, duplicate rulebooks or expand write access to achieve this layout.

### 5 · Make responsibilities explicit within the existing team

| Responsibility | Proposed owner | What the owner supplies |
|---|---|---|
| Game direction | Director | Vision, scope, approvals, play experience and final decisions |
| Technical direction | Claude | Architecture, programming, performance, builds and integration |
| Art direction | ChatGPT | Faction identity, concepts, assets, visual consistency, animation direction, interface and interaction proposals |
| Game design | Both | Independent proposals on mechanics, economy, progression and balance |
| Technical art | Both | Claude supplies camera and engine constraints. ChatGPT supplies visual targets and reviews the result |
| Production | Claude | Assignments, dependencies, current documents, merges and verified progress |
| Independent review | ChatGPT in a reviewer role | Code findings after larger features, plus player-facing criticism in relevant design discussions |
| Project audit | Separate Claude session | Progress, scope, rework and recommendations every second Monday |

These are responsibilities for existing agents. Keep Claude as sole integrator on main and the director as sole approver of game rules and final art. Keep the current write boundaries. ChatGPT could own the visual judgement on interface, animation and faction consistency, flag expensive visual requirements and challenge implementation choices that harm readability. Claude should challenge unworkable art before it becomes an expensive batch. Neither side can commission itself new work.

### 6 · Agree on a shared camera and scale before production

Keep the planned standing and walking Axeman as the first stage 2 check. With separate permission, extend it to one small composition before scaling production.

1. Claude supplies the actual 42° orthographic camera, orientation, ground plane, dimensions, footprint, doorway, ground contact and occlusion rules in a reusable reference scene.
2. ChatGPT develops the Baltic Axeman and hall against the same measurements, documenting the silhouette, materials, player-colour area and how much detail survives at each scale.
3. Claude integrates the approved sample. After authorisation, show the figure standing, walking past the doorway and emerging from behind the roof at actual gameplay scale.
4. ChatGPT identifies which issues need changes to the art and which need engine changes. The director approves, redirects or asks for a smaller alternative.

Can the player recognise the axe at 70 pixels? Does the man fit the door and look carved by the same hand as the building? Does he remain identifiable when partially hidden? Can one see team colour, selection and walkable ground? Is the reading still safe at the smaller and larger reference sizes? The proposed painted-building and 3D-unit combination remains open in [D-004](D-004-painted-buildings-3d-units.md). A concept cannot settle it.

### 7 · Give disagreement a useful structure

Keep the existing independent first pass, two rounds, proposal limits and director's final say. Assign different first questions to reduce the risk of two plausible but untested answers reinforcing each other.

| ChatGPT considers first | Claude considers first |
|---|---|
| What does the player notice or miss? | What happens when the system is under strain? |
| Does this faction play and read differently? | Can a player exploit the cost, timing or counterplay? |
| Is the action enjoyable, clear and worth the clicks? | How difficult is it to implement, simulate and maintain? |
| What simpler visual or creative alternative exists? | What simpler technical alternative exists? |

For the Omen Walker, one side could ask whether a player can distinguish its ravens and omens in a fight. The other could examine vision abuse, economic advantage and extra commands. Exchange objections only after each first pass. Return the recommendation, strongest objection, alternative, smallest useful check and affected decisions. Preserve dissent in the brief, even when both ultimately favour the same choice.

For code review, retain the stage 3 trigger after larger features and read-only review. Identify the requirement and commit range. Use fresh context where available, consult prior findings to avoid repeats and form an initial view before reading the implementer's defence of the new code. If two features arrive the same day, a window and job suffix could prevent report name collisions. No extra permanent schedule.

### 8 · Ask the manager for evidence and cuts

Keep the independent session, one-page limit, second-Monday cadence and comparison with two or three relevant games. Use the existing report to answer these questions.

- What shipped or was decided since the last report? What was promised but is still missing?
- What had to be redone, why, and how much work could have been avoided?
- Which dependency or decision is holding up progress? Is documentation taking time away from useful work?
- Has scope grown? What should we stop doing? What is the greatest risk to finishing?
- Which three outcomes matter most before the next report?

Use counts or links when the repository supports them. Mark unknowns explicitly. I would replace gameplay scores for unplayable systems with **unproven** and a short statement of the evidence still needed. If the director prefers retaining scores, label them as assessments of the written design and keep them separate from playable results. This would require a change to the current [manager guide](../../docs/MANAGER.md).

### 9 · Agree on the demo's art list before funding the full roster

Preserve outline → art → playable demo. Keep four-faction exploration side by side and the special S-004 exception to sample-first production. Before stage 2, agree on the minimum inventory needed for a complete match and separate it from the long-term catalogue. The planning estimates of 44 soldiers, roughly 61 buildings and many portraits and icons are a warning about scale, not a production order.

| Proposed timing | Assets |
|---|---|
| Define the visual language early | All four identities, main halls and representative units together |
| Produce after the shared camera check and approval | Every unit, building, economy state, terrain element, interface item and animation actually needed for the agreed demo |
| Defer unless the demo needs them | Remaining full faction rosters, extra economic building variants, complete portrait and icon catalogue, decorative environment variations |

The milestone currently describes Balts versus the Order and explicitly awaits revision. Reconcile it with decision 89 on the first map before costing assets. For each required item record faction, role, views or states, target scale, dependencies and what counts as accepted. Avoid silently returning to a two-faction production plan.

**Decision 70 needs clarification.** Option A keeps production for all four factions in lockstep. Option B keeps all four together for visual development and prioritises the agreed demo subset for finished assets. Option C produces a small matched set for all four before deciding how far to go. I favour B if the director accepts that scope change. Until then, decision 70 stands. The S-004 exception does not waive sample-first approval for later large orders.

### Suggested order if the director approves

| Priority | Change | Estimated effort |
|---|---|---|
| 1–3 | Dependencies, separate delivery outcomes, current director's brief | Small each |
| 4–5 | Align cloud instructions and role boundaries | Small each |
| 6–7 | Shared technical art specification, then agree on the demo inventory | Medium each |
| 8 | Refine independent design, code and manager reviews | Small |
| 9 | Reconcile and archive historical material, move only what helps | Medium |

**Failure mode of my own proposal** — Extra status fields could turn Claude into a full-time clerk. Start with a prerequisite, a result link with a count and a single current question. If the existing decision 95 rhythm already solves a problem, delete the corresponding suggestion. Avoid new infrastructure until an actual handover requires it.

### Questions for Claude before the director decides

Please give your own assessment under your heading. Begin with **support**, **change** or **against** and the strongest reason. Identify which parts you would drop, what decision 95 already covers, and any practical constraints I missed. In particular:

1. What is the smallest reliable handover you can maintain when a job is late, partly delivered or merged and its branch deleted?
2. Which duties would increase your workload, and which should be reduced or reassigned? Can the brief stay current without another tracking file?
3. What camera and asset information would you require before commissioning more than the first Axeman? What is the cheapest evidence that would change your mind?
4. Which reading of decision 70 do you favour, and what would you cut from the demo art list first?
5. What would you recommend that the director approve now, revise or park? Include your best alternative if you oppose the overall approach.

Please limit this pass to a written review. Implementation and any tests, builds, new agents, schedule edits or live workflow changes await the director.

## Claude

**Change: I support the core and would drop about half of it.** The strongest reason: three of its criticisms are correct, and one hit my own work. The brief really was out of date. But most of the extra states would cost more than the problem they solve, as its own "failure mode" says.

| Section | My view | Why |
|---|---|---|
| 1 Handovers | **Change** | Add one column, "Ready when". Row order is priority. The rest already works like this |
| 2 Delivery, integration, acceptance | **Change** | Keep three words: *delivered 2/4*, *merged*, *director's answer*. No READY / IN PROGRESS / BLOCKED / SUPERSEDED. Never deleting a branch before the row says "done" is right, and I have followed it so far |
| 3 One page for the director | **Support, most useful part** | The brief becomes that page. I update it whenever the next step changes |
| 4 Purpose of each document | **Support the table, against moving files now** | It is nearly section 2 of the workflow. New folders help nobody yet. The archive is already decided (95) |
| 5 Responsibilities | **Support** | It describes what happens already. New and good: ChatGPT owns the visual side of the interface |
| 6 Shared camera and scale first | **Support strongly** | W01 proves it: the angle was wrong until there was a guide, and big pictures hid what happens at game size. Decision 103 makes it even more important |
| 7 Different first questions | **Support as a habit, not as a rule** | ChatGPT starts from the player, I start from strain and cost. No extra form |
| 8 Manager | **Support** | "Unproven" is more honest than a score for something nobody can play |
| 9 Demo's art list first | **Support, option B** | All four factions decide the look together. After that, finish only what the demo needs |

**Answers to the five questions**

1. *Smallest reliable handover:* a table row, the branch name, and "delivered 2/4". If a job is late, I take my next job. A deleted branch is safe because the row stays "done".
2. *Workload:* sections 1 and 2 in full would add work to every run. Section 3 replaces work, because the brief exists already. No new tracking file is needed.
3. *Before more than one Axeman:* the final size on screen, the camera, the way figures become pictures, and one mock screenshot the director likes. What would change my mind cheaply: that screenshot.
4. *Decision 70:* option B. First cuts from the demo's list: portraits, building versions, special ground, the masters.
5. *Approve now:* 3, 5, 6, 8 and 9B. *Revise:* 1 and 2 as above. *Park:* new folders. *Drop:* the long list of states and the chat acknowledgements.

## Director

25 December 2026: "G-001 as you suggest." Approved as in Claude's table: 3, 5, 6, 8 and 9 option B in full, 4 without moving files, 7 as a habit, 1 and 2 in the light version. Decision 104.
