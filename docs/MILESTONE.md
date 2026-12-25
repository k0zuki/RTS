# The first demo

> Stage 3 of the [plan](PLAN.md). Rewritten on 25 December 2026 after decisions 84, 89, 104 and 106. The older version, "The Ford", is in the Git history. **◇** marks proposals. Nothing is built before stage 3.

**The question:** is it fun to grow a small village into a mixed army and beat a neighbour who is doing the same?

## Two steps

| Step | Who plays | Goes on when |
|---|---|---|
| **1. The mirror** | Balts against Balts, in two colours, against the computer | The director says it is fun |
| **2. The first real demo** | Balts against the Order | The director has played whole matches on both sides |

Both use one simple, balanced map with fields and forests. A match lasts 25 to 35 minutes. It runs on Windows 10.

## What must be finished

**The full roster of both factions** (decision 106), as listed in the [outline](GAME_OUTLINE.md).

| | Balts, for step 1 | Order, for step 2 |
|---|---|---|
| Soldiers | 11 | 11 |
| Villager, worker, trader | 3 | 3 |
| Buildings | 15 | 16, because of the mill and bakery |
| Ram ◇ | 1, shared by both | |

**Also:** ground, trees, rocks and a road for one map, the notable places on it, icons and simple menus, and a sound for each important thing.

**Not needed for the demo** ◇ building versions, large portraits, the other maps, story, saving, multiplayer, the Horde and the Byzantines.

## The order of building ◇

Each part ends in something the director can play. The roster grows with it, so a mistake in the first soldier is not repeated ten times.

1. **Walk and fight:** Axeman and Hunter, selecting, moving, running, fog.
2. **Live:** main hall, houses, food, wood, workers, villagers, and training by walking into a building.
3. **Grow:** iron, trade and raids, all basic and mixed soldiers, ranks, healing.
4. **Hold and break:** walls, gates, towers, the ram.
5. **Explore:** notable places, the specialist's journey, the special unit, research, the master.
6. **A thinking opponent:** the computer builds, raids, defends and attacks. **The mirror is complete.**
7. **The Order.**

## Done when

- The director has played whole matches to a win and to a loss, and wants to play again.
- A villager can become an Axeman and then a mixed soldier by one chain of orders.
- An army of only one kind loses to a sensible mix of the same cost.
- The village survives a small raid and recovers.
- The game stays smooth with 200 people on the map, on the director's computer.

Which of these are checked with automatic tests is asked before each test (decision 94).

## The largest risk

Animated people. Twenty-two soldiers must stand, walk, fight and fall in every direction. How they are made is decided after the style is chosen, and is tried with **one Axeman** before any other soldier is drawn.
