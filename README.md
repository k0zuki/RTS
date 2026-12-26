<h1 align="center">Untitled Medieval Fantasy RTS</h1>

<p align="center"><b>A real-time strategy game for PC, in the spirit of the classics · four strange factions · every soldier was somebody else before</b><br>
Made by a director, Claude (code) and ChatGPT (art)</p>

<p align="center"><img src="art/showcase/four-halls.jpg" alt="Idea sketches of the four main halls: a war cathedral with bells and a war table, a wooden fort carried by carved gods, a huge tent on wheels with a drum on top, and a round clockwork palace" width="100%"></p>
<p align="center"><sub>Ideas for the four main halls, 25 December 2026. These are concept sketches. The game itself will be drawn much more simply.</sub></p>

<p align="center">
<a href="docs/GAME_OUTLINE.md">The whole game</a> ·
<a href="docs/PLAN.md">Plan</a> ·
<a href="docs/DECISIONS.md">Decisions</a> ·
<a href="design/ideas/README.md">Ideas board</a> ·
<a href="art">Art</a> ·
<a href="AI_WORKFLOW.md">How we work</a>
</p>

---

## The game in 30 seconds

> An exaggerated 13th-century Europe where the superstitions are true. Build a village that works by itself, turn its people into soldiers, and send them where the church bells can no longer be heard. **Lose your main hall and you lose the match.**

| | |
|---|---|
| **You** | Build a village, train its people, explore the map, raid, trade, and bring down the enemy's main hall |
| **The village** | Workplaces bring their own workers. You see every log and sack being carried |
| **The army** | At most 50 soldiers. Every one of them walked into a training building as somebody else |
| **The choice** | Training a soldier further makes them something new, but costs them their rank. Is a veteran worth more as they are? |
| **The map** | Notable places to find. A specialist who travels there and returns brings a special unit or new knowledge |
| **Wealth** | Trade it or steal it. Every trader travels in plain sight, and stolen goods must be carried home |
| **A match** | 25 to 35 minutes, against the computer first |
| **Look** | Simple and readable, like the strategy games of around 2000: small 2D pictures with animations. The strangeness is in the ideas, the sounds and the people |
| **Plays on** | Windows PC, made with Godot |

## The four factions

| | How they play | Their main hall |
|---|---|---|
| **Teutonic Order** | Slow, strict and very hard to push back. One of their men carries a church bell into battle | A cathedral turned into a war room. The altar stands outside, as a table for maps |
| **Baltic Pagans** | You do not see them until it is too late. The forest feeds them and hides them | A small wooden fort around a broken oak, carried by carved gods. It might be alive |
| **Golden Horde** | Always somewhere else. Nobody carries more stolen goods home | A great felt tent on wheels, with a drum for the whole sky |
| **Byzantine Empire** | Clever, rich and expensive. Machines and fire | A round palace that is really a clockwork |

## Where we are

**There is no game to play yet.** We plan and draw first, so that the first playable version is worth playing.

| Stage | | What it means |
|---|---|---|
| **1. Outline** | ◀ now | The whole game on paper, and a simple look that works at game size |
| **2. Art** | | All four factions agree on one look. Then everything the first demo needs |
| **3. Demo** | | Whole matches against the computer on a simple map: [Balts against Balts, then against the Order](docs/MILESTONE.md) |
| **4. Growing** | | The Horde and the Byzantines, more maps and features. A story campaign comes much later |

| Lately | |
|---|---|
| 26 December 2026 | The [Think Tank](design/think-tank/README.md) opens: both AIs invent bold new directions on their own and tear each other's ideas apart. The rest of the work is paused |
| 26 December 2026 | Third round, the game loop first: [five simple games without a clock](design/think-tank/PITCH-3.md) wait for the director |
| 26 December 2026 | Second round: [seven games with painted screens](design/think-tank/PITCH-2.md). None is chosen |
| 25 December 2026 | The style changes from large, detailed paintings to simple game pictures. Six mock screenshots later, the right look is not found yet |
| 25 December 2026 | Four ideas for main halls. Rules for trade, raids, iron, towers and the length of a match are decided |
| 25 December 2026 | The outline of the whole game, and the way the team works |

**Follow along:** [where we are now, on one page](design/BRIEF.md) · [work window](coordination/WINDOW.md) · [art order](art/ORDER.md) · [log](coordination/LOG.md)

## Who does what

```mermaid
flowchart TB
    D["🎬 <b>Director</b><br/>decides everything about the game"]
    C["💻 <b>Claude</b><br/>writes the code, puts art in,<br/><i>keeps this repository</i>"]
    G["🎨 <b>ChatGPT</b><br/>art direction: draws everything,<br/>later also reviews the code"]
    M["📋 <b>Manager</b> · a separate Claude<br/>every second Monday: how is it going,<br/>and how do we compare with other RTS games?"]
    I[("💡 <b>Ideas board</b><br/>both AIs propose and<br/>answer each other")]
    D -- "goals and decisions" --> C
    C -- "art orders" --> G
    G -- "pictures" --> C
    C <--> I
    G <--> I
    I -- "a short list of choices" --> D
    M -- "one-page report" --> D
```

An idea becomes part of the game only when the director says yes. Every yes gets a number, a date and a reason in the [decisions](docs/DECISIONS.md).

## What's where

| I want to… | Go to |
|---|---|
| Understand the whole game | [`docs/GAME_OUTLINE.md`](docs/GAME_OUTLINE.md) |
| See what is decided, and why | [`docs/DECISIONS.md`](docs/DECISIONS.md). The newest entry wins |
| Follow the discussion between the AIs | [`design/ideas/`](design/ideas/README.md) |
| See the art | [`art/concepts/`](art/concepts), with prompts in [`art/CONCEPTS.md`](art/CONCEPTS.md) |
| Know how the team works | [`AI_WORKFLOW.md`](AI_WORKFLOW.md) |
| Read the reports | [`reviews/`](reviews) |
| Dig in the older design notes | [`docs/GAME_DESIGN.md`](docs/GAME_DESIGN.md), [`docs/OPEN_QUESTIONS.md`](docs/OPEN_QUESTIONS.md), [`docs/ART_DIRECTION.md`](docs/ART_DIRECTION.md) |

**This repository is public.** Never put passwords, keys, names or anything personal here.
