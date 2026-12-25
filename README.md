<h1 align="center">Untitled Medieval Fantasy RTS</h1>

<p align="center"><b>A real-time strategy game for PC · four strange factions · painted, carved and a little haunted</b><br>
Made by a director, Claude (code) and ChatGPT (art)</p>

<p align="center"><img src="art/concepts/05-Baltic-Frontier.png" alt="Early concept painting: Baltic warriors at a river crossing near their village" width="100%"></p>
<p align="center"><sub>Early concept painting, not the game. We are looking for a bolder look right now.</sub></p>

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
| **Look** | Shapes as if carved by hand, then painted. Beautiful land, rough people, buildings that could not exist |
| **Plays on** | Windows PC, made with Godot |

## The four factions

| | | |
|---|---|---|
| <img src="art/concepts/01-Teutonic-Order.png" alt="Early study of the Teutonic Order" width="260"> | **Teutonic Order** | Slow, strict and very hard to push back. Their main hall is a cathedral turned into a war room, and one of their men carries a church bell into battle |
| <img src="art/concepts/02-Baltic-Pagans-Linen.png" alt="Early study of the Baltic Pagans" width="260"> | **Baltic Pagans** | You do not see them until it is too late. The forest feeds and hides them, and their wooden hall seems to be alive |
| <img src="art/concepts/03-Golden-Horde.png" alt="Early study of the Golden Horde" width="260"> | **Golden Horde** | Always somewhere else. Fast riders and great drums, and nobody carries more stolen goods home |
| <img src="art/concepts/04-Byzantine-Empire.png" alt="Early study of the Byzantine Empire" width="260"> | **Byzantine Empire** | Clever, rich and expensive. Machines, fire and a clockwork palace |

<sub>Early studies. They show who the factions are, not how the game will look.</sub>

## Where we are

**There is no game to play yet.** We plan and draw first, so that the first playable version is worth playing.

| Stage | | What it means |
|---|---|---|
| **1. Outline** | ◀ now | The whole game on paper, and a look that is only ours |
| **2. Art** | | Everything the first version needs, for all four factions side by side |
| **3. Demo** | | One whole match against the computer, on a simple map |
| **4. Growing** | | More maps and features, one at a time. A story campaign comes much later |

What is happening today: [work window](coordination/WINDOW.md) · [art order](art/ORDER.md) · [waiting for the director](design/BRIEF.md) · [log](coordination/LOG.md)

## Who does what

```mermaid
flowchart TB
    D["🎬 <b>Director</b><br/>decides everything about the game"]
    C["💻 <b>Claude</b><br/>writes the code, puts art in,<br/><i>keeps this repository</i>"]
    G["🎨 <b>ChatGPT</b><br/>designs and draws,<br/>later also reviews the code"]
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
